import type { Article, ArticleSection } from "@/lib/articles";
import { gitCourseTitle } from "./git-course";
import { gitRepositorySections } from "./git-repository-article";
import { gitStatusSections } from "./git-status-article";
import { gitStagingSections } from "./git-staging-article";

function reviewSummary(sections: ArticleSection[]) {
  const blocks = sections.flatMap(section => section.blocks ?? []);
  const cardCount = blocks.flatMap(block => block.type === "flashcards" ? block.cards : []).length;
  const questionCount = blocks.flatMap(block => block.type === "quiz-mode" ? block.questions : []).length;
  return `${cardCount} flashcards · ${questionCount} test questions`;
}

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
    practiceTime: reviewSummary(gitRepositorySections),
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
}, {
  slug: "git-status",
  title: "Status",
  excerpt: "Read Git's change report and recognize untracked, staged, unstaged, and clean states.",
  topic: "Git",
  date: "Dec 10, 2026",
  readTime: "4 min read",
  accent: "coral",
  number: "02",
  series: {
    title: gitCourseTitle,
    order: 2,
    hideSectionNumbers: true,
    practiceTime: reviewSummary(gitStatusSections),
    nextTitle: "Staging",
    nextDescription: "Choose the changes to include in your next recorded version.",
    exercise: { id: "try-it-yourself", label: "Read your file's state" },
    illustration: { line: "git status", value: "??", notes: ["Read the report.", "Know what's pending."] },
  },
  sections: gitStatusSections,
  sources: [{ title: "Git · Status reference", url: "https://git-scm.com/docs/git-status" }],
}, {
  slug: "git-staging",
  title: "Staging",
  excerpt: "Select files with git add and see why later edits need to be staged again.",
  topic: "Git",
  date: "Dec 10, 2026",
  readTime: "5 min read",
  accent: "coral",
  number: "03",
  series: {
    title: gitCourseTitle,
    order: 3,
    hideSectionNumbers: true,
    practiceTime: reviewSummary(gitStagingSections),
    nextTitle: "Commit",
    nextDescription: "Record the contents you have prepared with a clear message.",
    exercise: { id: "stage-one-file", label: "Stage your file" },
    illustration: { line: "git add notes.txt", value: "index", notes: ["Choose the files.", "Prepare the contents."] },
  },
  sections: gitStagingSections,
  sources: [{ title: "Git · Adding file contents", url: "https://git-scm.com/docs/git-add" }],
}];
