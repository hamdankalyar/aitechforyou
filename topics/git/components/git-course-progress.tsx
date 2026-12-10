import Link from "next/link";
import { articles } from "@/lib/articles";
import { getGitCourseLessons } from "@/topics/git/content/git-course";
import { gitLessons } from "@/topics/git/content/git-learning";

export function GitCourseProgress({ href }: { href: string }) {
  const lessons = getGitCourseLessons(articles, gitLessons);
  const index = lessons.findIndex(lesson => lesson.href === href || lesson.practice.some(practice => practice.href === href));
  if (index < 0) return null;
  const current = lessons[index];
  const previous = lessons[index - 1];
  const practiceIndex = current.practice.findIndex(practice => practice.href === href);
  const next = practiceIndex >= 0 && current.practice[practiceIndex + 1] ? current.practice[practiceIndex + 1] : lessons[index + 1];

  return <nav className="series-navigation" aria-label="Git course navigation">
    {href !== current.href ? <Link className="series-nav-card series-previous" href={current.href}><span>← Back to topic</span><strong>{current.title}</strong></Link>
      : previous && <Link className="series-nav-card series-previous" href={previous.href}><span>← Previous lesson</span><strong>{previous.title}</strong></Link>}
    <Link className="series-nav-card series-course" href="/courses/git"><span>Lesson {index + 1} of {lessons.length}</span><strong>Git course</strong></Link>
    {next && <Link className="series-nav-card series-next" href={next.href}><span>Next lesson →</span><strong>{next.title}</strong></Link>}
  </nav>;
}
