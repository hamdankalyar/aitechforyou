import type { Article } from "@/lib/articles";

export const gitCourseTitle = "Git, topic by topic";

export const gitCourseGroups = [
  { id: "repository", title: "Repository", lessons: [
    { href: "/articles/git-repository" },
    { href: "/articles/git-status" },
    { href: "/articles/git-staging" },
    { href: "/articles/git-commit" },
    { href: "/articles/git-log" },
  ] },
  { id: "internals", title: "Internals", lessons: [
    { href: "/articles/git-different-hashes" },
    { href: "/articles/git-plumbing" },
    { href: "/articles/git-cat-file" },
    { href: "/articles/git-trees-and-blobs" },
    { href: "/articles/git-storing-data" },
  ] },
  { id: "config", title: "Config", lessons: [
    { href: "/articles/git-config" },
  ] },
  { id: "branching", title: "Branching", lessons: [
    { href: "/articles/git-branching" },
  ] },
  { id: "merge", title: "Git Merge", lessons: [
    { href: "/articles/git-merge" },
  ] },
  { id: "rebase", title: "Rebase", lessons: [
    { href: "/articles/git-rebase" },
  ] },
  { id: "reset", title: "Reset", lessons: [
    { href: "/articles/git-reset" },
  ] },
  { id: "remote", title: "Git Remote", lessons: [
    { href: "/articles/git-remote" },
  ] },
  { id: "github", title: "GitHub", lessons: [
    { href: "/articles/git-github" },
  ] },
  { id: "gitignore", title: "Gitignore", lessons: [
    { href: "/articles/git-gitignore" },
  ] },
  { id: "fork", title: "Fork", lessons: [
    { href: "/articles/git-fork" },
  ] },
  { id: "reflog", title: "Git Reflog", lessons: [
    { href: "/articles/git-reflog" },
  ] },
  { id: "conflicts", title: "Conflicts", lessons: [
    { href: "/articles/git-conflicts" },
  ] },
  { id: "squashing", title: "Squashing", lessons: [
    { href: "/articles/git-squashing" },
  ] },
  { id: "stash", title: "Git Stash", lessons: [
    { href: "/articles/git-stash" },
  ] },
  { id: "revert", title: "Revert", lessons: [
    { href: "/articles/git-revert" },
  ] },
  { id: "cherry-pick", title: "git cherry-pick", lessons: [
    { href: "/articles/git-cherry-pick" },
  ] },
  { id: "bisect", title: "Bisect", lessons: [
    { href: "/articles/git-bisect" },
  ] },
  { id: "worktree", title: "Git Worktree", lessons: [
    { href: "/articles/git-worktree" },
  ] },
  { id: "tag", title: "Tag", lessons: [
    { href: "/articles/git-tag" },
  ] },
];

export function getGitCourseLessons(articles: Article[]) {
  return gitCourseGroups.flatMap(group => group.lessons.map(lesson => {
    const article = articles.find(article => article.topic === "Git" && `/articles/${article.slug}` === lesson.href);
    if (!article) throw new Error(`Git course article is missing: ${lesson.href}`);
    return { href: lesson.href, title: article.title, group: group.id, article };
  }));
}
