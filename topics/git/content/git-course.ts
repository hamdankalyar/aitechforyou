import type { Article } from "@/lib/articles";
import type { GitLessonSummary } from "./git-short-lessons";

export const gitCourseTitle = "Git, topic by topic";

export const gitCourseGroups = [
  { id: "getting-started", title: "Getting started", lessons: [
    { href: "/articles/git-is-a-time-machine", practice: ["/learn/git/what-git-remembers"] },
    { href: "/learn/git/install", practice: [] },
    { href: "/articles/git-config-identity-and-overrides", practice: ["/learn/git/configure"] },
    { href: "/articles/git-repository", practice: ["/learn/git/init"] },
  ] },
  { id: "recording-changes", title: "Recording changes", lessons: [
    { href: "/articles/from-edited-file-to-first-commit", practice: ["/learn/git/stage-a-file", "/learn/git/first-commit", "/learn/git/commit-again"] },
    { href: "/articles/git-log", practice: ["/learn/git/read-history", "/articles/git-status-diff-and-log"] },
  ] },
  { id: "internals", title: "Internals", lessons: [
    { href: "/articles/git-different-hashes", practice: [] },
    { href: "/articles/git-plumbing", practice: [] },
  ] },
  { id: "branches-and-merging", title: "Branches and merging", lessons: [
    { href: "/articles/branches-are-labels-that-move", practice: [] },
    { href: "/articles/how-git-brings-two-branches-together", practice: [] },
    { href: "/articles/a-conflict-is-a-question-you-can-answer", practice: [] },
    { href: "/articles/merge-versus-rebase", practice: [] },
    { href: "/articles/put-unfinished-work-on-a-shelf", practice: [] },
  ] },
  { id: "working-together", title: "Working together", lessons: [
    { href: "/articles/teach-git-what-to-ignore", practice: [] },
    { href: "/articles/your-branch-their-branch-and-origin-main", practice: [] },
    { href: "/articles/push-pull-and-the-upstream-connection", practice: [] },
    { href: "/articles/from-fork-to-pull-request", practice: [] },
  ] },
];

export function getGitCourseLessons(articles: Article[], shortLessons: GitLessonSummary[]) {
  const resources = new Map<string, Pick<GitLessonSummary, "href" | "title" | "description" | "time">>([
    ...shortLessons.map(lesson => [lesson.href, lesson] as const),
    ...articles.filter(article => article.topic === "Git").map(article => [
      `/articles/${article.slug}`,
      { href: `/articles/${article.slug}`, title: article.title, description: article.excerpt, time: article.readTime },
    ] as const),
  ]);
  const resource = (href: string) => {
    const lesson = resources.get(href);
    if (!lesson) throw new Error(`Git course resource is missing: ${href}`);
    return lesson;
  };
  return gitCourseGroups.flatMap(group => group.lessons.map(lesson => ({
    ...resource(lesson.href), group: group.id, practice: lesson.practice.map(resource),
  })));
}
