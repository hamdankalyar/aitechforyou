import type { Article } from "@/lib/articles";
import { gitCourseTitle } from "./git-course";
import { gitRepositorySections } from "./git-repository-article";

const reviewBlocks = gitRepositorySections.flatMap(section => section.blocks ?? []);
const cardCount = reviewBlocks.flatMap(block => block.type === "flashcards" ? block.cards : []).length;
const questionCount = reviewBlocks.flatMap(block => block.type === "quiz-mode" ? block.questions : []).length;

export const gitCourseArticles: Article[] = [{
  slug: "git-repository",
  title: "Repository",
  excerpt: "Create a local repository and understand where your project files and Git's information belong.",
  topic: "Git",
  date: "Dec 10, 2026",
  readTime: "4 min read",
  featured: true,
  accent: "coral",
  number: "01",
  series: {
    title: gitCourseTitle,
    order: 1,
    hideSectionNumbers: true,
    practiceTime: `${cardCount} flashcards · ${questionCount} test questions`,
    nextTitle: "Status",
    nextDescription: "Check which files Git sees in your practice repository.",
    exercise: { id: "create-repository", label: "Create a repository" },
    illustration: { line: "git init", value: "repo", notes: ["Your project.", "Its history."] },
  },
  sections: gitRepositorySections,
  sources: [
    { title: "Git · Initializing a repository", url: "https://git-scm.com/docs/git-init" },
    { title: "Git · Repository layout", url: "https://git-scm.com/docs/gitrepository-layout" },
  ],
}];
