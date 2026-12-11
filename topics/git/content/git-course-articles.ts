import type { Article, ArticleSection } from "@/lib/articles";
import { gitCourseTitle } from "./git-course";
import { gitRepositorySections } from "./git-repository-article";
import { gitStatusSections } from "./git-status-article";
import { gitStagingSections } from "./git-staging-article";
import { gitCommitSections } from "./git-commit-article";
import { gitLogSections } from "./git-log-article";
import { gitDifferentHashesSections } from "./git-different-hashes-article";
import { gitPlumbingSections } from "./git-plumbing-article";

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
}, {
  slug: "git-commit",
  title: "Commit",
  excerpt: "Record prepared work with a clear message, correct the latest commit, and build your project history.",
  topic: "Git",
  date: "Dec 11, 2026",
  readTime: "5 min read",
  accent: "coral",
  number: "04",
  series: {
    title: gitCourseTitle,
    order: 4,
    hideSectionNumbers: true,
    practiceTime: reviewSummary(gitCommitSections),
    nextTitle: "Git log",
    nextDescription: "Read the commits recorded in your practice repository.",
    exercise: { id: "record-first-commit", label: "Record your first commit" },
    illustration: { line: 'git commit -m "Add notes"', value: "commit", notes: ["Record the work.", "Describe the change."] },
  },
  sections: gitCommitSections,
  sources: [
    { title: "Git · Recording and amending commits", url: "https://git-scm.com/docs/git-commit" },
    { title: "Git book · Commit identity", url: "https://git-scm.com/book/en/v2/Getting-Started-First-Time-Git-Setup" },
  ],
}, {
  slug: "git-log",
  title: "Git log",
  excerpt: "Read commit entries, choose a compact view, and follow the labels and connections in history.",
  topic: "Git",
  date: "Dec 11, 2026",
  readTime: "6 min read",
  accent: "coral",
  number: "05",
  series: {
    title: gitCourseTitle,
    order: 5,
    hideSectionNumbers: true,
    practiceTime: reviewSummary(gitLogSections),
    nextTitle: "Different Hashes",
    nextDescription: "Explore which information affects a commit's identifier.",
    exercise: { id: "try-it-yourself", label: "Read your history" },
    illustration: { line: "git log --oneline", value: "history", notes: ["Find the change.", "Follow its past."] },
  },
  sections: gitLogSections,
  sources: [{ title: "Git · Log reference", url: "https://git-scm.com/docs/git-log" }],
}, {
  slug: "git-different-hashes",
  title: "Different Hashes",
  excerpt: "Find out why matching files can produce different commit identifiers and inspect the stored details behind a hash.",
  topic: "Git",
  date: "Dec 11, 2026",
  readTime: "5 min read",
  accent: "coral",
  number: "06",
  series: {
    title: gitCourseTitle,
    order: 6,
    hideSectionNumbers: true,
    practiceTime: reviewSummary(gitDifferentHashesSections),
    nextTitle: "Git Plumbing",
    nextDescription: "Follow an object identifier to its storage location.",
    exercise: { id: "inspect-a-commit", label: "Inspect the hash inputs" },
    illustration: { line: "files + commit details", value: "hash", notes: ["Same files?", "Check every input."] },
  },
  sections: gitDifferentHashesSections,
  sources: [
    { title: "Git book · Commit objects", url: "https://git-scm.com/book/en/v2/Git-Internals-Git-Objects" },
    { title: "Git · Hash formats", url: "https://git-scm.com/docs/hash-function-transition" },
    { title: "Git · Repository object format", url: "https://git-scm.com/docs/git-rev-parse" },
  ],
}, {
  slug: "git-plumbing",
  title: "Git Plumbing",
  excerpt: "Follow a full object hash to its storage path and understand how Git organizes loose and packed objects.",
  topic: "Git",
  date: "Dec 11, 2026",
  readTime: "5 min read",
  accent: "coral",
  number: "07",
  series: {
    title: gitCourseTitle,
    order: 7,
    hideSectionNumbers: true,
    practiceTime: reviewSummary(gitPlumbingSections),
    nextTitle: "cat-file",
    nextDescription: "Read an object's type, size, and contents through Git.",
    exercise: { id: "inspect-storage", label: "Explore object storage" },
    illustration: { line: ".git/objects/5b/…", value: "objects", notes: ["Split the hash.", "Find its file."] },
  },
  sections: gitPlumbingSections,
  sources: [
    { title: "Git · Repository layout", url: "https://git-scm.com/docs/gitrepository-layout" },
    { title: "Git · Object storage counts", url: "https://git-scm.com/docs/git-count-objects" },
    { title: "Git book · Plumbing and porcelain", url: "https://git-scm.com/book/en/v2/Git-Internals-Plumbing-and-Porcelain" },
  ],
}];
