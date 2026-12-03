import type { Metadata } from "next";
import Link from "next/link";
import { ArticleCard } from "@/components/article-card";
import { articles, javascriptCategories, javascriptMentalModelCategories } from "@/lib/articles";

export const metadata: Metadata = {
  title: "JavaScript Course",
  description: "Learn JavaScript with articles organized into Basic, Advanced, Functions, The Hard Parts of JavaScript, Interviews, Performance, and OOP.",
  alternates: { canonical: "/courses/javascript" },
};

function sectionTitle(category: (typeof javascriptCategories)[number]) {
  return category === "Mental Model" ? "The Hard Parts of JavaScript" : category;
}

export default function JavaScriptCoursePage() {
  const lessons = articles.filter(article => article.topic === "JavaScript")
    .sort((a, b) => (a.series?.order ?? 0) - (b.series?.order ?? 0));

  return (
    <main id="main" className="page-main shell course-page">
      <Link className="back-link" href="/courses">← All courses</Link>
      <div className="page-hero">
        <span className="eyebrow"><span /> {lessons.length} articles · {javascriptCategories.length} sections</span>
        <h1>JavaScript.</h1>
        <p>Start with the basics, then explore each part of the language. Every article has examples you can run.</p>
      </div>
      <nav className="filter-row course-categories" aria-label="JavaScript sections">
        {javascriptCategories.map(category => (
          <a href={`#${category.toLowerCase().replaceAll(" ", "-")}`} key={category}>{sectionTitle(category)}</a>
        ))}
      </nav>
      {javascriptCategories.map(category => {
        const groups = category === "Mental Model" ? javascriptMentalModelCategories : [category];
        const categoryArticles = lessons.filter(article => groups.some(group => article.category === group));
        const id = category.toLowerCase().replaceAll(" ", "-");
        return (
          <section className="course-section" id={id} aria-labelledby={`${id}-heading`} key={category}>
            <div className="course-section-heading">
              <h2 id={`${id}-heading`}>{sectionTitle(category)}</h2>
              <span>{categoryArticles.length} {categoryArticles.length === 1 ? "article" : "articles"}</span>
            </div>
            {categoryArticles.length ? (
              <div className="articles-grid">
                {groups.flatMap(group =>
                  categoryArticles.filter(article => article.category === group).map((article, index) => (
                    <ArticleCard
                      key={article.slug}
                      article={article}
                      id={category === "Mental Model" && index === 0 ? group.toLowerCase().replaceAll(" ", "-") : undefined}
                    />
                  ))
                )}
              </div>
            ) : <p className="course-empty">No articles yet in {category}.</p>}
          </section>
        );
      })}
    </main>
  );
}
