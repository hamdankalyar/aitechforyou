import Link from "next/link";
import { articles } from "@/lib/articles";
import { getGitCourseLessons } from "@/topics/git/content/git-course";

export function GitCourseProgress({ href }: { href: string }) {
  const lessons = getGitCourseLessons(articles);
  const index = lessons.findIndex(lesson => lesson.href === href);
  if (index < 0) return null;
  const previous = lessons[index - 1];
  const next = lessons[index + 1];
  const upcoming = lessons[index].article.series?.nextTitle;

  return <nav className="series-navigation" aria-label="Git course navigation">
    {previous && <Link className="series-nav-card series-previous" href={previous.href}><span>← Previous lesson</span><strong>{previous.title}</strong></Link>}
    <Link className="series-nav-card series-course" href="/courses/git"><span>Course</span><strong>Git course</strong></Link>
    {next ? <Link className="series-nav-card series-next" href={next.href}><span>Next lesson →</span><strong>{next.title}</strong></Link>
      : upcoming && <div className="series-nav-card series-next is-disabled" aria-disabled="true"><span>Next lesson · In preparation</span><strong>{upcoming}</strong></div>}
  </nav>;
}
