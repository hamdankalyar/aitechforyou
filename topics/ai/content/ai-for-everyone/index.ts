import type { Article } from "@/lib/articles";
import { module1 } from "./module-1";
import { module2 } from "./module-2";
import { module3 } from "./module-3";
import { module4 } from "./module-4";

export const aiForEveryoneModules = [module1, module2, module3, module4];

export const aiForEveryoneArticles = aiForEveryoneModules.flatMap((module, moduleIndex) =>
  module.lessons.map((lesson, lessonIndex): Extract<Article, { topic: "AI for Everyone" }> => ({
    topic: "AI for Everyone",
    moduleNumber: moduleIndex + 1,
    number: `${moduleIndex + 1}.${lessonIndex + 1}`,
    title: lesson.title,
    slug: `ai-for-everyone-${lesson.slug}`,
    excerpt: lesson.excerpt,
    date: "Dec 3, 2026",
    readTime: `${lesson.videoMinutes} min video`,
    accent: "blue",
    lectureUrl: `https://www.coursera.org/learn/ai-for-everyone/item/${lesson.lectureId}`,
    sections: lesson.sections,
  }))
);
