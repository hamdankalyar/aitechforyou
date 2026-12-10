import Link from "next/link";
import type { Article } from "@/lib/articles";
import { ArrowUpRight } from "./icons";

export function ArticleCard({ article, id, headingLevel = 3 }: { article: Article; id?: string; headingLevel?: 3 | 4 }) {
  const Heading = headingLevel === 4 ? "h4" : "h3";
  return (
    <article id={id} className={`article-card ${article.accent}`}>
      <div className="card-topline">
        <span>{article.topic}</span>
      </div>
      <div className="card-art" aria-hidden="true">
        <span className="art-ring" />
        <span className="art-dot" />
        <span className="art-line" />
      </div>
      <div className="card-copy">
        {article.readTime && <p>{article.readTime}</p>}
        <Heading><Link href={`/articles/${article.slug}`}>{article.title}</Link></Heading>
        {article.excerpt && <p>{article.excerpt}</p>}
      </div>
      <Link className="card-link" href={`/articles/${article.slug}`} aria-label={`Read ${article.title}`}>
        Read {article.series ? "guide" : "article"} <ArrowUpRight size={18} />
      </Link>
    </article>
  );
}
