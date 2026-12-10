import type { Metadata } from "next";
import Link from "next/link";
import { articles } from "@/lib/articles";
import { getGitCourseLessons, gitCourseGroups } from "@/topics/git/content/git-course";
import { gitLessons } from "@/topics/git/content/git-learning";
import "@/topics/git/git-learning.css";

export const metadata: Metadata = {
  title: "Git Course",
  description: "Learn Git in order, from your first repository to branches and collaboration, with examples and practice for each topic.",
  alternates: { canonical: "/courses/git" },
};

export default function GitCoursePage() {
  const lessons = getGitCourseLessons(articles, gitLessons);

  return (
    <main id="main" className="page-main shell course-page">
      <Link className="back-link" href="/courses">← All courses</Link>
      <div className="page-hero">
        <span className="eyebrow"><span /> {lessons.length} {lessons.length === 1 ? "lesson" : "lessons"} · Topic by topic</span>
        <h1>Git.</h1>
        <p>Start at the beginning and follow the lessons in order. Each topic brings its explanations, examples, and practice together.</p>
        <div className="git-course-actions">
          <Link className="button dark" href={lessons[0].href}>Start the course →</Link>
          <Link className="text-link" href="/learn/git">Command reference ↗</Link>
        </div>
      </div>
      <nav className="filter-row course-categories" aria-label="Git sections">
        {gitCourseGroups.map(group => <a href={`#${group.id}`} key={group.id}>{group.title}</a>)}
      </nav>
      {gitCourseGroups.map(group => {
        const groupLessons = lessons.filter(lesson => lesson.group === group.id);
        return (
          <section className="course-section" id={group.id} aria-labelledby={`${group.id}-heading`} key={group.id}>
            <div className="course-section-heading">
              <h2 id={`${group.id}-heading`}>{group.title}</h2>
              <span>{groupLessons.length} {groupLessons.length === 1 ? "lesson" : "lessons"}</span>
            </div>
            <div className="articles-grid">
              {groupLessons.map(lesson => (
                <article className="git-course-card" key={lesson.href}>
                  <div className="git-resource-meta"><span>Lesson {lessons.indexOf(lesson) + 1}</span><span>{lesson.time}</span></div>
                  <h3><Link href={lesson.href}>{lesson.title}</Link></h3>
                  <p>{lesson.description}</p>
                  <Link className="git-course-open" href={lesson.href}>Open lesson →</Link>
                  {lesson.practice.length > 0 && <details className="git-course-practice">
                    <summary>Optional practice &amp; commands</summary>
                    <ul>{lesson.practice.map(practice => <li key={practice.href}><Link href={practice.href}>{practice.title}</Link></li>)}</ul>
                  </details>}
                </article>
              ))}
            </div>
          </section>
        );
      })}
    </main>
  );
}
