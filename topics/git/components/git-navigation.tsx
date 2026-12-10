import Link from "next/link";
import { gitReferenceGroups } from "@/topics/git/content/git-references";

export function GitNavigation({ current }: { current?: "course" | "reference" }) {
  return <nav className="git-resource-links" aria-label="Git resources">
    <Link href="/courses/git" aria-current={current === "course" ? "page" : undefined}>← Git course</Link>
    {current !== "reference" && <Link href="/learn/git">Command reference ↗</Link>}
  </nav>;
}

export function GitReferenceOutline({ current }: { current?: string }) {
  return <nav className="git-reference-outline" aria-label="Git reference topics">
    <Link className="git-reference-home" href="/learn/git">Command reference</Link>
    {gitReferenceGroups.map(group => <div key={group.label}>
      <div className="git-label">{group.label}</div>
      {group.references.map(reference => <Link key={reference.href} href={reference.href} aria-current={current === reference.href ? "page" : undefined}>{reference.title}</Link>)}
    </div>)}
    <div className="git-reference-related"><div className="git-label">Learn step by step</div><Link href="/courses/git">Open the Git course ↗</Link></div>
  </nav>;
}
