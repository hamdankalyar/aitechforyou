import Link from "next/link";
import { gitLessons } from "@/topics/git/content/git-learning";
import { articles } from "@/lib/articles";
import { getGitCourseLessons } from "@/topics/git/content/git-course";

export function GitLessonOutline({ current }: { current?: string }) {
  const lessons = getGitCourseLessons(articles, gitLessons);
  return <nav className="git-outline" aria-label="Git lesson outline">
    <div className="git-label">Learn Git</div>
    <h2>A little at a time.</h2>
    <p>Follow the course one topic at a time.</p>
    <ol>{lessons.map((lesson, index) => <li key={lesson.href}>
      <Link href={lesson.href} aria-current={current === lesson.href ? "page" : lesson.practice.some(practice => practice.href === current) ? "step" : undefined}><span className="git-step">{String(index + 1).padStart(2, "0")}</span><span>{lesson.title}{(current === lesson.href || lesson.practice.some(practice => practice.href === current)) && <small>You’re here</small>}</span></Link>
    </li>)}</ol>
  </nav>;
}
