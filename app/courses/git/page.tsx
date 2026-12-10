import type { Metadata } from "next";
import Link from "next/link";
import { ArticleCard } from "@/components/article-card";
import { articles } from "@/lib/articles";
import { getGitCourseLessons, gitCourseGroups } from "@/topics/git/content/git-course";

export const metadata: Metadata = {
  title: "Git Course",
  description: "Learn Git one topic at a time with short explanations, hands-on examples, flashcards, and short tests.",
  alternates: { canonical: "/courses/git" },
};

export default function GitCoursePage() {
  const lessons = getGitCourseLessons(articles);

  return (
    <main id="main" className="page-main shell course-page">
      <Link className="back-link" href="/courses">← All courses</Link>
      <div className="page-hero">
        <span className="eyebrow"><span /> {lessons.length} {lessons.length === 1 ? "article" : "articles"} · {gitCourseGroups.length} {gitCourseGroups.length === 1 ? "section" : "sections"}</span>
        <h1>Git.</h1>
        <p>Start with a repository, then learn one topic at a time. Each lesson includes practice, flashcards, and a short test.</p>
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
              <span>{groupLessons.length} {groupLessons.length === 1 ? "article" : "articles"}</span>
            </div>
            <div className="articles-grid">
              {groupLessons.map(lesson => <ArticleCard key={lesson.href} article={lesson.article} />)}
            </div>
          </section>
        );
      })}
    </main>
  );
}
