import type { Metadata } from "next";
import Link from "next/link";
import { ArticleCard } from "@/components/article-card";
import { aiForEveryoneArticles, aiForEveryoneModules } from "@/topics/ai/content/ai-for-everyone";

export const metadata: Metadata = {
  title: "AI for Everyone",
  description: "Lecture-by-lecture study notes for Andrew Ng’s AI for Everyone course from DeepLearning.AI.",
  alternates: { canonical: "/courses/ai-for-everyone" },
};

export default function AIForEveryonePage() {
  return (
    <main id="main" className="page-main shell course-page">
      <Link className="back-link" href="/courses">← All courses</Link>
      <div className="page-hero">
        <span className="eyebrow"><span /> {aiForEveryoneArticles.length} lectures · {aiForEveryoneModules.length} modules</span>
        <h1>AI for Everyone</h1>
        <p>Study notes for Andrew Ng’s DeepLearning.AI course. Each lesson links to the original lecture and transcript on Coursera.</p>
      </div>
      <nav className="filter-row course-categories" aria-label="Course modules">
        {aiForEveryoneModules.map((module, index) => (
          <a href={`#module-${index + 1}`} key={module.title}>{module.title}</a>
        ))}
      </nav>
      {aiForEveryoneModules.map((module, index) => {
        const number = index + 1;
        const lessons = aiForEveryoneArticles.filter(article => article.moduleNumber === number);
        return (
          <section className="course-section" id={`module-${number}`} aria-labelledby={`module-heading-${number}`} key={module.title}>
            <div className="course-section-heading">
              <h2 id={`module-heading-${number}`}>{number}. {module.title}</h2>
              <span>{lessons.length} lectures</span>
            </div>
            <div className="articles-grid">
              {lessons.map(article => <ArticleCard key={article.slug} article={article} />)}
            </div>
          </section>
        );
      })}
    </main>
  );
}
