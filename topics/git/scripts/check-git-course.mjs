// Run against a local server: node topics/git/scripts/check-git-course.mjs [base URL]
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, relative, isAbsolute } from "node:path";
import { gitRepositorySections } from "../content/git-repository-article.ts";
import { gitStatusSections } from "../content/git-status-article.ts";
import { gitCourseGroups } from "../content/git-course.ts";
import { gitCourseRedirects } from "../content/git-course-redirects.ts";
import ts from "typescript";

const lessonContent = [
  { slug: "git-repository", title: "Repository", sections: gitRepositorySections },
  { slug: "git-status", title: "Status", sections: gitStatusSections },
];
for (const { sections } of lessonContent) {
  const ids = sections.map(section => section.id);
  assert.equal(new Set(ids).size, ids.length, "Section anchors must be unique");
  for (const section of sections) {
    for (const paragraph of section.paragraphs) {
      const text = typeof paragraph === "string" ? paragraph : paragraph.text;
      assert.match(text, /^\*\*[^*]+\*\* /, "Each teaching bullet starts with a bold term");
      assert.ok(text.split(/\s+/).length <= 22, `Keep this bullet short: ${text}`);
    }
  }
  const quiz = sections.flatMap(section => section.blocks ?? []).find(block => block.type === "quiz-mode");
  assert.ok(quiz.questions.length > 0, "Each lesson needs a test, without a fixed question count");
  const cards = sections.flatMap(section => section.blocks ?? []).find(block => block.type === "flashcards");
  assert.ok(cards.cards.length > 0, "Each lesson needs flashcards");
  assert.doesNotMatch(JSON.stringify(sections), /notion|notebook|dynamic-birch/i);
  for (const question of quiz.questions) {
    assert.equal(question.answers.filter(answer => answer.correct).length, 1);
    assert.ok(question.answers.every(answer => answer.explanation.trim().length > 0));
  }
}

// Exercise the exact beginner workflow in an isolated temporary repository.
const tempRoot = realpathSync(tmpdir());
const practice = mkdtempSync(join(tempRoot, "git-course-check-"));
const git = (...args) => execFileSync("git", args, { cwd: practice, encoding: "utf8", env: { ...process.env, LC_ALL: "C" } }).trim();
try {
  assert.match(git("--version"), /git version/);
  assert.match(git("init"), /Initialized empty Git repository/);
  assert.match(git("status"), /No commits yet/);
  writeFileSync(join(practice, "notes.txt"), "My first Git note\n");
  assert.equal(git("-c", "core.excludesFile=", "status", "--short", "--untracked-files=all"), "?? notes.txt");
  assert.equal(git("ls-files"), "", "Saving the file must not stage it");
  assert.equal(readFileSync(join(practice, "notes.txt"), "utf8"), "My first Git note\n");
  writeFileSync(join(practice, "notes.txt"), "My first Git note\nI can read Git status.\n");
  assert.match(git("status"), /Untracked files:[\s\S]*notes\.txt/);
  assert.equal(git("-c", "core.excludesFile=", "status", "--short"), "?? notes.txt", "Editing an untracked file leaves it untracked");
  assert.equal(git("ls-files"), "", "Checking status must not stage the file");

  // Produce the illustrated later states without changing the learner's repository.
  git("add", "notes.txt");
  assert.match(git("status"), /Changes to be committed:[\s\S]*new file:\s+notes\.txt/);
  git("-c", "user.name=Course Check", "-c", "user.email=course@example.test", "-c", "commit.gpgSign=false", "-c", "core.hooksPath=disabled-hooks", "commit", "-m", "Add practice notes");
  assert.match(git("status"), /nothing to commit, working tree clean/);
  assert.doesNotMatch(git("status"), /notes\.txt/, "Unchanged committed files are omitted");
  writeFileSync(join(practice, "notes.txt"), "A later edit\n");
  assert.match(git("status"), /Changes not staged for commit:[\s\S]*modified:\s+notes\.txt/);
  git("add", "notes.txt");
  writeFileSync(join(practice, "notes.txt"), "Another edit after staging\n");
  const mixed = git("status");
  assert.match(mixed, /Changes to be committed:/);
  assert.match(mixed, /Changes not staged for commit:/);
  assert.equal((mixed.match(/modified:\s+notes\.txt/g) ?? []).length, 2);
} finally {
  const target = realpathSync(practice);
  const withinTemp = relative(tempRoot, target);
  assert.ok(!withinTemp.startsWith("..") && !isAbsolute(withinTemp) && withinTemp.startsWith("git-course-check-"));
  rmSync(target, { recursive: true, force: true });
}

const base = process.argv[2] ?? "http://localhost:3000";
async function page(path) {
  const response = await fetch(new URL(path, base));
  assert.equal(response.status, 200, path);
  return response.text();
}
const course = await page("/courses/git");
assert.match(course, /href="\/articles\/git-repository"/);
assert.doesNotMatch(course, /Course notes|href="\/learn\/git\?view=guides"/);
assert.match(course, /class="article-card coral"/, "Use the shared JavaScript course card layout");
assert.doesNotMatch(course, /Optional practice|git-course-card|Command reference/);
const primaryLessons = gitCourseGroups.flatMap(group => group.lessons);
const allCoursePaths = primaryLessons.map(lesson => lesson.href);
assert.equal(new Set(allCoursePaths).size, allCoursePaths.length, "Each lesson appears once in the course");
for (const path of allCoursePaths) assert.ok(course.includes(`href="${path}"`), `Published lesson is listed: ${path}`);
// Every published Git article belongs to the new course.
const registry = ts.createSourceFile("git-course-articles.ts", readFileSync(new URL("../content/git-course-articles.ts", import.meta.url), "utf8"), ts.ScriptTarget.Latest, true);
function checkRegistry(node) {
  if (ts.isObjectLiteralExpression(node)) {
    const fields = Object.fromEntries(node.properties.filter(ts.isPropertyAssignment).map(property => [property.name.getText(registry), property.initializer]));
    if (fields.topic && ts.isStringLiteral(fields.topic) && fields.topic.text === "Git") {
      assert.ok(allCoursePaths.includes(`/articles/${fields.slug.text}`), `List ${fields.slug.text}`);
    }
  }
  ts.forEachChild(node, checkRegistry);
}
checkRegistry(registry);
const mainRegistry = readFileSync(new URL("../../../lib/articles.ts", import.meta.url), "utf8");
assert.match(mainRegistry, /\.\.\.gitCourseArticles/);
assert.doesNotMatch(mainRegistry, /topic: "Git",/, "Old inline Git articles must stay unpublished");
for (let index = 0; index < primaryLessons.length; index++) {
  const lesson = primaryLessons[index];
  const html = await page(lesson.href);
  const navigation = html.match(/<nav class="series-navigation" aria-label="Git course navigation">([\s\S]*?)<\/nav>/)?.[1];
  assert.ok(navigation, `${lesson.href} has course navigation`);
  if (index > 0) assert.ok(navigation.includes(`href="${primaryLessons[index - 1].href}"`), `${lesson.href} previous lesson`);
  if (index < primaryLessons.length - 1) assert.ok(navigation.includes(`href="${primaryLessons[index + 1].href}"`), `${lesson.href} next lesson`);
  else assert.doesNotMatch(navigation, /<a[^>]*series-next/, "Unpublished lessons must not have active next links");
  assert.doesNotMatch(html, /class="git-navigation"|>Course notes<|>Guides<|>Git guides</);
}
const legacy = await fetch(new URL("/learn/git?view=guides", base));
assert.equal(new URL(legacy.url).pathname, "/courses/git", "Old guide hub leads to the course");
for (const { slug, title, sections } of lessonContent) {
  const article = (await page(`/articles/${slug}`)).replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "").replace(/<!--[\s\S]*?-->/g, "");
  const quiz = sections.flatMap(section => section.blocks ?? []).find(block => block.type === "quiz-mode");
  const cards = sections.flatMap(section => section.blocks ?? []).find(block => block.type === "flashcards");
  for (const { id } of sections) assert.ok(article.includes(`id="${id}"`), id);
  assert.match(article, /href="\/courses\/git"/);
  assert.ok(article.includes(`Question 1 of ${quiz.questions.length}`));
  assert.ok(article.includes(`${cards.cards.length} flashcards · ${quiz.questions.length} test questions`));
  assert.ok(article.includes(`${title} flashcards`));
  assert.equal((article.match(/← Git course/g) ?? []).length, 1, "Only one back link above the lesson");
}
assert.match(await page("/courses"), /href="\/courses\/git"/);
const sitemap = await page("/sitemap.xml");
assert.match(sitemap, /\/courses\/git</);
for (const route of gitCourseRedirects) {
  const response = await fetch(new URL(route.source, base), { redirect: "manual" });
  assert.equal(response.status, 307, route.source);
  assert.equal(new URL(response.headers.get("location"), base).pathname, route.destination);
  assert.ok(!sitemap.includes(`${route.source}</loc>`), `Retired URL is absent from sitemap: ${route.source}`);
  assert.ok(!course.includes(`href="${route.source}"`), `Retired lesson is absent from course: ${route.source}`);
}
console.log("Git course checks passed: rebuilt course cards, variable quiz count, flashcards, one back link, retired URLs, navigation, sitemap, and practice commands.");
