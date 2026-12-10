import Link from "next/link";
import { articles } from "@/lib/articles";
import { getGitCourseLessons } from "@/topics/git/content/git-course";

export function GitLessonOutline({ current }: { current?: string }) {
  const lessons = getGitCourseLessons(articles);
  return <nav className="git-outline" aria-label="Git lesson outline">
    <div className="git-label">Learn Git</div>
    <h2>A little at a time.</h2>
    <p>Follow the course one topic at a time.</p>
    <ol>{lessons.map(lesson => <li key={lesson.href}>
      <Link href={lesson.href} aria-current={current === lesson.href ? "page" : undefined}>{lesson.title}</Link>
    </li>)}</ol>
  </nav>;
}
