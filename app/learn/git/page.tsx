import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight } from "@/components/icons";
import { GitNavigation, GitReferenceOutline } from "@/topics/git/components/git-navigation";
import { articles } from "@/lib/articles";
import { getGitResources, searchGitResources } from "@/topics/git/content/git-learning";
import { gitReferenceGroups } from "@/topics/git/content/git-references";
import "@/topics/git/git-learning.css";

export const metadata: Metadata = {
  title: "Git Command Reference",
  description: "Look up a Git command, then return to the Git course for explanations and practice.",
  alternates: { canonical: "/learn/git" },
};

export default async function GitLearningPage({ searchParams }: { searchParams: Promise<{ q?: string | string[]; view?: string | string[] }> }) {
  const params = await searchParams;
  const query = (Array.isArray(params.q) ? params.q[0] : params.q ?? "").trim();
  if (params.view === "guides" && !query) redirect("/courses/git");
  const resources = getGitResources(articles);
  const results = query ? searchGitResources(resources, query) : [];
  const result = (resource: { href: string; kind: string; time: string; title: string; description: string }) => <Link className="git-result" href={resource.href} key={resource.href}><div className="git-resource-meta"><span>{resource.kind === "Reference" ? "Command reference" : "Lesson"}</span>{resource.kind !== "Reference" && <span>{resource.time}</span>}</div><h3>{resource.title} <ArrowRight size={20} /></h3><p>{resource.description}</p></Link>;

  return <main id="main" className="git-learning git-reference-hub shell">
    <header className="git-hub-hero">
      <GitNavigation current="reference" />
      <div className="git-label">Quick lookup</div>
      <h1>{query ? "Find a Git answer." : "Git Command Reference"}</h1>
      <p>Find a command when you need it. For step-by-step learning, follow the <Link href="/courses/git">Git course</Link>.</p>
      <form action="/learn/git" method="get" role="search" className="git-search">
        <label htmlFor="git-query">Search Git commands and lessons</label>
        <div><input id="git-query" name="q" type="search" defaultValue={query} placeholder="Try “git config” or “set email”" /><button type="submit" className="button dark">Search <ArrowRight size={18} /></button></div>
      </form>
    </header>
    <div className="git-hub-grid">
      <aside><GitReferenceOutline /></aside>
      <div className="git-catalog">
        {query ? <section aria-labelledby="catalog-heading">
          <div className="git-section-heading"><div><span className="git-label">Search all Git resources</span><h2 id="catalog-heading">{`${results.length} ${results.length === 1 ? "result" : "results"} for “${query}”`}</h2></div><Link href="/learn/git">Clear search</Link></div>
          {query && results.length === 0 && <p className="git-empty">No published page matches that yet. Try “email”, “snapshot”, or “merge”, or clear the search to browse everything available.</p>}
          {results.map(result)}
        </section> : gitReferenceGroups.map((group, index) => <section key={group.label} aria-labelledby={`group-${index}`}>
          <div className="git-section-heading"><div>{index === 0 && <span className="git-label">Browse by topic</span>}<h2 id={`group-${index}`}>{group.label}</h2></div></div>
          {group.references.map(reference => result({ ...reference, kind: "Reference" }))}
        </section>)}
        {!query && <aside className="git-hub-guide"><span className="git-label">New to Git?</span><h2>Start with the course.</h2><Link href="/courses/git">Follow the lessons in order <ArrowRight size={18} /></Link></aside>}
      </div>
    </div>
  </main>;
}
