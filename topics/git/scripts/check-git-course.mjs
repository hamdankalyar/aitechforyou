// Use --offline before deployment, or pass the deployed base URL for page checks.
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, unlinkSync, writeFileSync } from "node:fs";
import { inflateSync } from "node:zlib";
import { tmpdir } from "node:os";
import { join, relative, isAbsolute } from "node:path";
import { gitRepositorySections } from "../content/git-repository-article.ts";
import { gitStatusSections } from "../content/git-status-article.ts";
import { gitStagingSections } from "../content/git-staging-article.ts";
import { gitCommitSections } from "../content/git-commit-article.ts";
import { gitLogSections } from "../content/git-log-article.ts";
import { gitDifferentHashesSections } from "../content/git-different-hashes-article.ts";
import { gitPlumbingSections } from "../content/git-plumbing-article.ts";
import { gitCatFileSections } from "../content/git-cat-file-article.ts";
import { gitTreesAndBlobsSections } from "../content/git-trees-and-blobs-article.ts";
import { gitStoringDataSections } from "../content/git-storing-data-article.ts";
import { gitConfigSections } from "../content/git-config-article.ts";
import { gitBranchingSections } from "../content/git-branching-article.ts";
import { gitMergingSections } from "../content/git-merging-article.ts";
import { gitRebaseSections } from "../content/git-rebase-article.ts";
import { gitResetSections } from "../content/git-reset-article.ts";
import { gitRemotesSections } from "../content/git-remotes-article.ts";
import { gitGithubSections } from "../content/git-github-article.ts";
import { gitGitignoreSections } from "../content/git-gitignore-article.ts";
import { gitForkingSections } from "../content/git-forking-article.ts";
import { gitReflogSections } from "../content/git-reflog-article.ts";
import { gitConflictsSections } from "../content/git-conflicts-article.ts";
import { gitSquashingSections } from "../content/git-squashing-article.ts";
import { gitStashingSections } from "../content/git-stashing-article.ts";
import { gitRevertSections } from "../content/git-revert-article.ts";
import { gitCherryPickSections } from "../content/git-cherry-pick-article.ts";
import { gitBisectSections } from "../content/git-bisect-article.ts";
import { gitWorktreeSections } from "../content/git-worktree-article.ts";
import { gitTagSections } from "../content/git-tag-article.ts";
import { gitCourseGroups } from "../content/git-course.ts";
import { gitCourseRedirects } from "../content/git-course-redirects.ts";
import ts from "typescript";

const lessonContent = [
  { slug: "git-repository", title: "Repository", sections: gitRepositorySections },
  { slug: "git-status", title: "Status", sections: gitStatusSections },
  { slug: "git-staging", title: "Staging", sections: gitStagingSections },
  { slug: "git-commit", title: "Commit", sections: gitCommitSections },
  { slug: "git-log", title: "Git log", sections: gitLogSections },
  { slug: "git-different-hashes", title: "Different Hashes", sections: gitDifferentHashesSections },
  { slug: "git-plumbing", title: "Git Plumbing", sections: gitPlumbingSections },
  { slug: "git-cat-file", title: "cat-file", sections: gitCatFileSections },
  { slug: "git-trees-and-blobs", title: "Trees and Blobs", sections: gitTreesAndBlobsSections },
  { slug: "git-storing-data", title: "Storing Data", sections: gitStoringDataSections },
  { slug: "git-config", title: "Config", sections: gitConfigSections },
  { slug: "git-branching", title: "Branching", sections: gitBranchingSections },
  { slug: "git-merge", title: "Git Merge", sections: gitMergingSections },
  { slug: "git-rebase", title: "Rebase", sections: gitRebaseSections },
  { slug: "git-reset", title: "Reset", sections: gitResetSections },
  { slug: "git-remote", title: "Git Remote", sections: gitRemotesSections },
  { slug: "git-github", title: "GitHub", sections: gitGithubSections },
  { slug: "git-gitignore", title: "Gitignore", sections: gitGitignoreSections },
  { slug: "git-fork", title: "Fork", sections: gitForkingSections },
  { slug: "git-reflog", title: "Git Reflog", sections: gitReflogSections },
  { slug: "git-conflicts", title: "Conflicts", sections: gitConflictsSections },
  { slug: "git-squashing", title: "Squashing", sections: gitSquashingSections },
  { slug: "git-stash", title: "Git Stash", sections: gitStashingSections },
  { slug: "git-revert", title: "Revert", sections: gitRevertSections },
  { slug: "git-cherry-pick", title: "git cherry-pick", sections: gitCherryPickSections },
  { slug: "git-bisect", title: "Bisect", sections: gitBisectSections },
  { slug: "git-worktree", title: "Git Worktree", sections: gitWorktreeSections },
  { slug: "git-tag", title: "Tag", sections: gitTagSections },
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
  git("config", "core.autocrlf", "false");
  git("config", "commit.gpgSign", "false");
  git("config", "core.hooksPath", "disabled-hooks");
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
  const beforeEdit = "My first Git note\nI can read Git status.";
  assert.equal(git("show", ":notes.txt"), beforeEdit);
  writeFileSync(join(practice, "notes.txt"), `${beforeEdit}\nI choose what to stage.\n`);
  assert.equal(git("show", ":notes.txt"), beforeEdit, "A later save must not change staged contents");
  assert.match(git("status"), /Changes not staged for commit:/);
  git("add", "notes.txt");
  assert.equal(git("show", ":notes.txt"), `${beforeEdit}\nI choose what to stage.`);
  assert.doesNotMatch(git("status"), /Changes not staged for commit:/);
  // Continue the Commit lesson with identity settings limited to this disposable repository.
  git("config", "user.name", "Course Check");
  git("config", "user.email", "course@example.test");
  const firstResult = git("commit", "-m", "Add Git practice notes");
  assert.match(firstResult, /root-commit/);
  assert.match(firstResult, /1 file changed, 3 insertions/);
  assert.equal(git("show", "-s", "--format=%an <%ae>"), "Course Check <course@example.test>");
  const originalCommit = git("rev-parse", "HEAD");
  const originalTree = git("rev-parse", "HEAD^{tree}");
  assert.throws(() => git("commit", "-m", "Nothing new"), error => error.status === 1 && /nothing to commit/.test(error.stdout));
  git("commit", "--amend", "-m", "Record initial Git practice notes");
  const amendedCommit = git("rev-parse", "HEAD");
  assert.notEqual(amendedCommit, originalCommit, "Changing the message replaces the commit identifier");
  assert.equal(git("rev-parse", "HEAD^{tree}"), originalTree, "A message-only amendment retains the snapshot");
  assert.equal(git("rev-list", "--count", "HEAD"), "1", "Amend replaces the tip rather than adding an entry");
  assert.equal(git("show", "-s", "--format=%s"), "Record initial Git practice notes");
  const threeLines = `${beforeEdit}\nI choose what to stage.`;
  const fourLines = `${threeLines}\nI can record a commit.`;
  writeFileSync(join(practice, "notes.txt"), `${fourLines}\n`);
  git("add", "notes.txt");
  git("commit", "-m", "Add a note about committing");
  assert.equal(git("rev-list", "--count", "HEAD"), "2");
  assert.equal(git("rev-parse", "HEAD^"), amendedCommit, "The second commit extends the amended history");
  assert.equal(git("show", "HEAD^:notes.txt"), threeLines);
  assert.equal(git("show", "HEAD:notes.txt"), fourLines);
  // Read exactly the two-commit history used in the Git log lesson.
  const latestCommit = git("rev-parse", "HEAD");
  const currentBranch = git("branch", "--show-current");
  const fullEntry = git("log", "-1");
  assert.ok(fullEntry.includes(`commit ${latestCommit}`));
  assert.match(fullEntry, /Author: Course Check <course@example\.test>/);
  assert.match(fullEntry, /Date:\s+.+/);
  assert.match(fullEntry, /Add a note about committing/);
  assert.equal((fullEntry.match(/^commit /gm) ?? []).length, 1);
  const compactRows = git("log", "--oneline", "--decorate=no", "-2").split("\n");
  assert.deepEqual(compactRows.map(row => row.slice(row.indexOf(" ") + 1)), ["Add a note about committing", "Record initial Git practice notes"]);
  assert.ok(latestCommit.startsWith(compactRows[0].split(" ")[0]));
  assert.ok(amendedCommit.startsWith(compactRows[1].split(" ")[0]));
  assert.ok(git("log", "--oneline", "--decorate", "-2").includes(`HEAD -> ${currentBranch}`));
  assert.ok(git("log", "--oneline", "--decorate=full").includes(`HEAD -> refs/heads/${currentBranch}`));
  assert.doesNotMatch(compactRows.join("\n"), /HEAD|refs\/heads/);
  assert.equal((git("log", "--graph", "--oneline", "-2").match(/^\* /gm) ?? []).length, 2);
  const parentRows = git("log", "--parents", "--oneline", "--decorate=no", "-2").split("\n");
  const [ownHash, parentHash] = parentRows[0].split(" ");
  assert.ok(latestCommit.startsWith(ownHash));
  assert.ok(amendedCommit.startsWith(parentHash));
  assert.match(parentRows[1], /^[0-9a-f]+ Record initial Git practice notes$/);
  assert.equal(git("rev-parse", "HEAD"), latestCommit, "Log options must not change the current commit");
  assert.equal(readFileSync(join(practice, "notes.txt"), "utf8"), `${fourLines}\n`);

  // Recalculate the actual commit identifier, then change one stored field at a time.
  const objectFormat = git("rev-parse", "--show-object-format");
  assert.ok(["sha1", "sha256"].includes(objectFormat));
  assert.equal(latestCommit.length, objectFormat === "sha1" ? 40 : 64);
  const rawCommit = execFileSync("git", ["cat-file", "commit", "HEAD"], { cwd: practice, encoding: "utf8" });
  const hashCommit = data => createHash(objectFormat).update(`commit ${Buffer.byteLength(data)}\0`).update(data).digest("hex");
  assert.equal(hashCommit(rawCommit), latestCommit, "The identifier hashes the object header and complete commit bytes");
  const variants = {
    message: rawCommit.replace("Add a note about committing", "Describe committing in the notes"),
    snapshot: rawCommit.replace(/^tree [0-9a-f]+/m, `tree ${originalTree}`),
    parent: rawCommit.replace(/^parent [0-9a-f]+/m, `parent ${originalCommit}`),
    authorName: rawCommit.replace(/^author Course Check/m, "author Another Writer"),
    authorEmail: rawCommit.replace(/^author (.+) <[^>]+>/m, "author $1 <writer@example.test>"),
    authorTime: rawCommit.replace(/(^author .+> )(\d+)/m, (_, prefix, time) => prefix + (Number(time) + 1)),
    committerName: rawCommit.replace(/^committer Course Check/m, "committer Another Recorder"),
    committerEmail: rawCommit.replace(/^committer (.+) <[^>]+>/m, "committer $1 <recorder@example.test>"),
    committerTime: rawCommit.replace(/(^committer .+> )(\d+)/m, (_, prefix, time) => prefix + (Number(time) + 1)),
    timezone: rawCommit.replace(/(^committer .+> \d+ )([+-]\d{4})/m, (_, prefix, offset) => prefix + (offset === "+0000" ? "+0500" : "+0000")),
    extraHeader: rawCommit.replace("\n\n", "\nencoding UTF-8\n\n"),
  };
  for (const [field, variant] of Object.entries(variants)) {
    assert.notEqual(variant, rawCommit, `The ${field} fixture must change`);
    assert.notEqual(hashCommit(variant), latestCommit, `${field} contributes to the identifier`);
    const gitHash = execFileSync("git", ["hash-object", "-t", "commit", "--stdin"], { cwd: practice, encoding: "utf8", input: variant }).trim();
    assert.equal(hashCommit(variant), gitHash, `Match Git's calculation for ${field}`);
  }
  const fuller = git("show", "--no-patch", "--format=fuller", "HEAD");
  assert.match(fuller, /AuthorDate:/);
  assert.match(fuller, /CommitDate:/);
  const rawView = git("show", "--no-patch", "--format=raw", "HEAD");
  assert.match(rawView, /^tree [0-9a-f]+$/m);
  assert.match(rawView, /^parent [0-9a-f]+$/m);
  const firstView = git("show", "--no-patch", "--format=raw", "HEAD~1");
  assert.doesNotMatch(firstView, /^parent /m);
  assert.notEqual(rawView.match(/^tree (.+)$/m)[1], firstView.match(/^tree (.+)$/m)[1]);
  assert.equal(git("rev-parse", "HEAD"), latestCommit, "Inspection and hash calculations leave history unchanged");
  // Follow the full identifier to its loose file in this disposable repository.
  const storePath = git("rev-parse", "--git-path", "objects");
  assert.equal(storePath.replaceAll("\\", "/"), ".git/objects");
  const loosePath = join(practice, storePath, latestCommit.slice(0, 2), latestCommit.slice(2));
  assert.equal(inflateSync(readFileSync(loosePath)).toString("utf8"), `commit ${Buffer.byteLength(rawCommit)}\0${rawCommit}`);
  const storageCounts = () => Object.fromEntries(git("count-objects", "-v").split("\n").map(line => {
    const [key, value] = line.split(": ");
    return [key, Number(value)];
  }));
  assert.ok(storageCounts().count > 2, "Object counts include more than the two commits");
  assert.equal(storageCounts()["in-pack"], 0);
  assert.equal(storageCounts().packs, 0);
  assert.equal(git("rev-parse", "HEAD"), latestCommit, "Storage inspection leaves history unchanged");
  // Exercise cat-file on both practice commits in loose and packed storage.
  const checkCatFile = () => {
    for (const [objectName, expectedId, message] of [
      ["HEAD", latestCommit, "Add a note about committing"],
      ["HEAD~1", amendedCommit, "Record initial Git practice notes"],
    ]) {
      assert.equal(git("cat-file", "-t", objectName), "commit");
      assert.equal(git("cat-file", "-t", expectedId), "commit");
      const contents = execFileSync("git", ["cat-file", "-p", objectName], { cwd: practice });
      assert.match(contents.toString("utf8"), /^tree [0-9a-f]+\n/);
      assert.ok(contents.toString("utf8").endsWith(`\n\n${message}\n`));
      assert.equal(Number(git("cat-file", "-s", objectName)), contents.length, "Size counts content bytes without the object header");
      assert.equal(git("cat-file", "-p", expectedId), contents.toString("utf8").trim());
    }
    assert.equal(git("rev-parse", "HEAD"), latestCommit);
    assert.equal(git("show", ":notes.txt"), fourLines);
    assert.equal(readFileSync(join(practice, "notes.txt"), "utf8"), `${fourLines}\n`);
  };
  checkCatFile();
  // Verify the packed-object explanation only in the temporary fixture.
  git("repack", "-ad");
  assert.equal(existsSync(loosePath), false, "A packed commit need not retain its loose file");
  assert.ok(storageCounts()["in-pack"] > 0);
  assert.ok(storageCounts().packs > 0);
  assert.equal(execFileSync("git", ["cat-file", "commit", latestCommit], { cwd: practice, encoding: "utf8" }), rawCommit);
  assert.equal(git("rev-parse", "HEAD"), latestCommit, "Packing preserves object identifiers");
  checkCatFile();
  assert.match(git("status"), /nothing to commit, working tree clean/);
  // Follow the exact commit -> tree -> blob walkthrough using copied identifiers.
  const recordedTree = git("cat-file", "-p", "HEAD").match(/^tree ([0-9a-f]+)$/m)[1];
  assert.equal(git("cat-file", "-t", recordedTree), "tree");
  const treeEntry = git("cat-file", "-p", recordedTree).match(/^100644 blob ([0-9a-f]+)\tnotes\.txt$/);
  assert.ok(treeEntry, "The practice tree associates notes.txt with a regular-file blob");
  const recordedBlob = treeEntry[1];
  assert.equal(git("cat-file", "-t", recordedBlob), "blob");
  assert.equal(git("cat-file", "-p", recordedBlob), fourLines);
  assert.equal(git("cat-file", "-p", "HEAD:notes.txt"), fourLines);
  assert.equal(git("cat-file", "-t", "HEAD~1:notes.txt"), "blob");
  assert.equal(git("cat-file", "-p", "HEAD~1:notes.txt"), threeLines);
  assert.equal(git("rev-parse", "HEAD"), latestCommit);
  assert.equal(git("show", ":notes.txt"), fourLines);
  assert.equal(readFileSync(join(practice, "notes.txt"), "utf8"), `${fourLines}\n`);
  assert.doesNotMatch(git("status"), /notes\.txt/, "Unchanged committed files are omitted");
  writeFileSync(join(practice, "notes.txt"), "A later edit\n");
  assert.equal(git("cat-file", "-p", "HEAD:notes.txt"), fourLines, "Working edits do not alter the recorded blob");
  assert.equal(readFileSync(join(practice, "notes.txt"), "utf8"), "A later edit\n", "Reading a recorded path does not overwrite the working file");
  assert.match(git("status"), /Changes not staged for commit:[\s\S]*modified:\s+notes\.txt/);
  git("add", "notes.txt");
  writeFileSync(join(practice, "notes.txt"), "Another edit after staging\n");
  const mixed = git("status");
  assert.match(mixed, /Changes to be committed:/);
  assert.match(mixed, /Changes not staged for commit:/);
  assert.equal((mixed.match(/modified:\s+notes\.txt/g) ?? []).length, 2);

  writeFileSync(join(practice, "app.js"), "console.log('Hello');\n");
  writeFileSync(join(practice, "README.md"), "Practice project\n");
  git("add", "app.js");
  assert.equal(git("ls-files", "README.md"), "", "Selecting one file must leave other new files untracked");
  git("add", "app.js", "README.md");
  assert.deepEqual(git("ls-files").split("\n"), ["README.md", "app.js", "notes.txt"], "Adding paths must retain previous selections");
  git("-c", "user.name=Course Check", "-c", "user.email=course@example.test", "-c", "commit.gpgSign=false", "-c", "core.hooksPath=disabled-hooks", "commit", "-m", "Add example files");

  mkdirSync(join(practice, "src"));
  writeFileSync(join(practice, "src", "child.txt"), "Nested file\n");
  writeFileSync(join(practice, "outside.txt"), "Root file\n");
  git("-C", "src", "add", ".");
  assert.equal(git("ls-files", "src/child.txt"), "src/child.txt");
  assert.equal(git("ls-files", "outside.txt"), "", "A nested dot must not select a file above it");
  writeFileSync(join(practice, "app.js"), "console.log('Updated');\n");
  unlinkSync(join(practice, "README.md"));
  writeFileSync(join(practice, ".git", "info", "exclude"), "ignored.tmp\n");
  writeFileSync(join(practice, "ignored.tmp"), "Ignored file\n");
  git("add", ".");
  const selection = git("diff", "--cached", "--name-status");
  assert.match(selection, /D\s+README\.md/);
  assert.match(selection, /M\s+app\.js/);
  assert.match(selection, /A\s+outside\.txt/);
  assert.equal(git("ls-files", "ignored.tmp"), "", "Dot selection must respect ignore rules for new files");
  const parentBeforeAmend = git("rev-parse", "HEAD^");
  const countBeforeAmend = git("rev-list", "--count", "HEAD");
  const preparedTree = git("write-tree");
  git("commit", "--amend", "-m", "Update practice examples");
  assert.equal(git("rev-parse", "HEAD^{tree}"), preparedTree, "Amend includes newly staged contents");
  assert.equal(git("rev-parse", "HEAD^"), parentBeforeAmend, "Amend leaves the earlier history intact");
  assert.equal(git("rev-list", "--count", "HEAD"), countBeforeAmend);
  // The fixture now contains src/child.txt; validate the illustrated subtree relationship.
  const nestedRoot = git("cat-file", "-p", "HEAD^{tree}");
  const subtreeId = nestedRoot.match(/^040000 tree ([0-9a-f]+)\tsrc$/m)[1];
  assert.equal(git("cat-file", "-t", subtreeId), "tree");
  const childBlobId = git("cat-file", "-p", subtreeId).match(/^100644 blob ([0-9a-f]+)\tchild\.txt$/)[1];
  assert.equal(git("cat-file", "-t", childBlobId), "blob");
  assert.equal(git("cat-file", "-p", childBlobId), "Nested file");
  assert.equal(git("cat-file", "-p", "HEAD:src/child.txt"), "Nested file");

  // Verify the separate illustrative merge graph and its two parent identifiers.
  const baseBranch = git("branch", "--show-current");
  git("switch", "-c", "log-feature");
  git("commit", "--allow-empty", "-m", "Add feature");
  const featureCommit = git("rev-parse", "HEAD");
  git("switch", baseBranch);
  git("commit", "--allow-empty", "-m", "Update notes");
  const baseCommit = git("rev-parse", "HEAD");
  git("merge", "--no-ff", "log-feature", "-m", "Merge feature");
  const mergeRow = git("log", "--parents", "--oneline", "--decorate=no", "-1").split(" ");
  assert.ok(git("rev-parse", "HEAD").startsWith(mergeRow[0]));
  assert.ok(baseCommit.startsWith(mergeRow[1]));
  assert.ok(featureCommit.startsWith(mergeRow[2]));
  assert.equal(mergeRow.slice(3).join(" "), "Merge feature");
  const mergeGraph = git("log", "--graph", "--oneline", "--decorate=no", "-4");
  assert.match(mergeGraph, /\|\\/);
  assert.match(mergeGraph, /\|\//);
  assert.match(mergeGraph, /Add feature/);
  assert.match(mergeGraph, /Update notes/);

  // Keep the Storing Data continuation separate from the earlier state fixtures.
  const storagePractice = join(practice, "storage-demo");
  mkdirSync(storagePractice);
  const storageGit = (...args) => execFileSync("git", args, { cwd: storagePractice, encoding: "utf8", env: { ...process.env, LC_ALL: "C" } }).trim();
  storageGit("init");
  for (const [key, value] of Object.entries({ "core.autocrlf": "false", "commit.gpgSign": "false", "core.hooksPath": "disabled-hooks", "user.name": "Course Check", "user.email": "course@example.test" })) storageGit("config", key, value);
  for (const [contents, message] of [[threeLines, "Record initial Git practice notes"], [fourLines, "Add a note about committing"]]) {
    writeFileSync(join(storagePractice, "notes.txt"), `${contents}\n`);
    storageGit("add", "notes.txt");
    storageGit("commit", "-m", message);
  }
  writeFileSync(join(storagePractice, "notes-copy.txt"), readFileSync(join(storagePractice, "notes.txt")));
  const fileHashes = storageGit("hash-object", "--no-filters", "notes.txt", "notes-copy.txt").split("\n");
  assert.equal(fileHashes.length, 2);
  assert.equal(fileHashes[0], fileHashes[1]);
  assert.equal(storageGit("ls-files", "notes-copy.txt"), "", "Calculating identifiers must not stage the copy");
  storageGit("add", "notes-copy.txt");
  storageGit("commit", "-m", "Add a copy of the practice notes");
  const reusedIds = storageGit("rev-parse", "HEAD~1:notes.txt", "HEAD:notes.txt", "HEAD:notes-copy.txt").split("\n");
  assert.equal(reusedIds.length, 3);
  assert.equal(new Set(reusedIds).size, 1, "Both names and commits share one blob identifier");
  const rootIds = storageGit("rev-parse", "HEAD~1^{tree}", "HEAD^{tree}").split("\n");
  assert.notEqual(rootIds[0], rootIds[1], "Adding a filename changes the root tree");
  const fiveLines = `${fourLines}\nGit reuses unchanged content.`;
  writeFileSync(join(storagePractice, "notes-copy.txt"), `${fiveLines}\n`);
  storageGit("add", "notes-copy.txt");
  storageGit("commit", "-m", "Update the copied notes");
  const changedIds = storageGit("rev-parse", "HEAD~1:notes-copy.txt", "HEAD:notes-copy.txt").split("\n");
  assert.notEqual(changedIds[0], changedIds[1]);
  const unchangedIds = storageGit("rev-parse", "HEAD~1:notes.txt", "HEAD:notes.txt").split("\n");
  assert.equal(unchangedIds[0], unchangedIds[1]);
  assert.equal(storageGit("cat-file", "-p", "HEAD~1:notes-copy.txt"), fourLines);
  assert.equal(storageGit("cat-file", "-p", "HEAD:notes-copy.txt"), fiveLines);
  assert.equal(storageGit("rev-list", "--count", "HEAD"), "4");
  assert.equal(storageGit("status", "--porcelain"), "");
  const branchRef = storageGit("symbolic-ref", "HEAD");
  assert.match(branchRef, /^refs\/heads\//);
  const storageTip = storageGit("rev-parse", "HEAD");
  assert.equal(readFileSync(join(storagePractice, ".git", branchRef), "utf8").trim(), storageTip);
  storageGit("pack-refs", "--all");
  assert.equal(storageGit("symbolic-ref", "HEAD"), branchRef);
  assert.equal(storageGit("rev-parse", "HEAD"), storageTip);
  storageGit("repack", "-ad");
  assert.equal(storageGit("cat-file", "-p", changedIds[0]), fourLines);
  assert.equal(storageGit("cat-file", "-p", changedIds[1]), fiveLines);

  // Redirect system/global configuration into the disposable fixture for every Config check.
  const configGlobal = join(practice, "config-global");
  const configSystem = join(practice, "config-system");
  writeFileSync(configGlobal, "");
  writeFileSync(configSystem, "");
  const configEnv = { ...process.env, LC_ALL: "C", GIT_CONFIG_GLOBAL: configGlobal, GIT_CONFIG_SYSTEM: configSystem, GIT_CONFIG_NOSYSTEM: "0", GIT_CONFIG_COUNT: "0" };
  delete configEnv.GIT_CONFIG;
  const configGit = (...args) => execFileSync("git", args, { cwd: storagePractice, encoding: "utf8", env: configEnv, stdio: "pipe" }).trim();
  const localBefore = configGit("config", "list", "--local");
  configGit("config", "set", "--local", "courseconfig.topic", "Git");
  assert.equal(configGit("config", "get", "--local", "courseconfig.topic"), "Git");
  assert.match(configGit("config", "list", "--local"), /courseconfig\.topic=Git/);
  assert.match(readFileSync(join(storagePractice, ".git", "config"), "utf8"), /\[courseconfig\]\s+topic = Git/);
  assert.equal(configGit("config", "get", "COURSECONFIG.TOPIC"), "Git");
  configGit("config", "set", "--global", "courseconfig.topic", "General");
  assert.equal(configGit("config", "get", "--global", "courseconfig.topic"), "General");
  assert.equal(configGit("config", "get", "courseconfig.topic"), "Git");
  assert.match(configGit("config", "get", "--show-origin", "--show-scope", "courseconfig.topic"), /^local\s+file:\.git\/config\s+Git$/);
  const origins = configGit("config", "get", "--all", "--show-origin", "--show-scope", "courseconfig.topic").split("\n");
  assert.equal(origins.length, 2);
  assert.match(origins[0], /^global\s+file:.*\s+General$/);
  assert.match(origins[1], /^local\s+file:.*\s+Git$/);
  assert.equal(configGit("-c", "courseconfig.topic=Temporary", "config", "get", "courseconfig.topic"), "Temporary");
  assert.equal(configGit("config", "get", "courseconfig.topic"), "Git");
  for (const reader of ["Maya", "Sam"]) configGit("config", "set", "--local", "--append", "courseconfig.reader", reader);
  assert.equal(configGit("config", "get", "--local", "--all", "courseconfig.reader"), "Maya\nSam");
  assert.equal(configGit("config", "get", "--local", "courseconfig.reader"), "Sam");
  assert.throws(() => configGit("config", "unset", "--local", "courseconfig.reader"), error => error.status === 5);
  assert.equal(configGit("config", "get", "--local", "--all", "courseconfig.reader"), "Maya\nSam", "Ambiguous removal must leave both entries intact");
  configGit("config", "unset", "--local", "--all", "courseconfig.reader");
  assert.equal(configGit("config", "get", "courseconfig.topic"), "Git");
  configGit("config", "unset", "--local", "courseconfig.topic");
  assert.equal(configGit("config", "get", "courseconfig.topic"), "General");
  configGit("config", "set", "--local", "courseconfig.topic", "Review");
  configGit("config", "set", "--local", "courseconfig.note", "Temporary");
  configGit("config", "remove-section", "--local", "courseconfig");
  assert.equal(configGit("config", "get", "courseconfig.topic"), "General");
  assert.throws(() => configGit("config", "get", "--local", "courseconfig.note"), error => error.status === 1 && error.stdout === "");
  configGit("config", "unset", "--global", "courseconfig.topic");
  assert.equal(configGit("config", "list", "--local"), localBefore, "Practice cleanup preserves other repository settings");
  assert.equal(configGit("config", "list", "--global"), "");
  assert.equal(configGit("rev-parse", "HEAD"), storageTip);
  assert.equal(configGit("rev-list", "--count", "HEAD"), "4");
  assert.equal(configGit("status", "--porcelain"), "");

  // The built-in preference affects new initialization, not the existing branch.
  const existingBranch = configGit("symbolic-ref", "HEAD");
  configGit("config", "set", "--global", "init.defaultBranch", "main");
  const newConfigRepo = join(practice, "config-new-repo");
  configGit("init", newConfigRepo);
  assert.equal(configGit("-C", newConfigRepo, "symbolic-ref", "HEAD"), "refs/heads/main");
  assert.equal(configGit("symbolic-ref", "HEAD"), existingBranch);
  // Verify the scope order in the new repository, including enabled worktree configuration.
  configGit("config", "set", "--system", "scopecheck.value", "System");
  assert.equal(configGit("-C", newConfigRepo, "config", "get", "scopecheck.value"), "System");
  configGit("config", "set", "--global", "scopecheck.value", "Global");
  assert.equal(configGit("-C", newConfigRepo, "config", "get", "scopecheck.value"), "Global");
  configGit("-C", newConfigRepo, "config", "set", "scopecheck.value", "Local");
  assert.equal(configGit("-C", newConfigRepo, "config", "get", "--worktree", "scopecheck.value"), "Local");
  configGit("-C", newConfigRepo, "config", "set", "--local", "extensions.worktreeConfig", "true");
  configGit("-C", newConfigRepo, "config", "set", "--worktree", "scopecheck.value", "Worktree");
  assert.equal(configGit("-C", newConfigRepo, "config", "get", "scopecheck.value"), "Worktree");
  assert.equal(configGit("-C", newConfigRepo, "-c", "scopecheck.value=Command", "config", "get", "scopecheck.value"), "Command");

  // Continue the four-commit practice through the Branching lesson.
  const branchStart = storageGit("branch", "--show-current");
  storageGit("switch", "-c", "notes-experiment");
  assert.equal(storageGit("branch", "--show-current"), "notes-experiment");
  assert.equal(storageGit("rev-parse", "HEAD"), storageTip);
  writeFileSync(join(storagePractice, "branch-note.txt"), "This note belongs to my branch experiment.\n");
  storageGit("add", "branch-note.txt");
  storageGit("commit", "-m", "Add a branching note");
  const experimentTip = storageGit("rev-parse", "HEAD");
  assert.equal(storageGit("rev-parse", branchStart), storageTip);
  assert.equal(storageGit("rev-list", "--count", "HEAD"), "5");
  storageGit("switch", "-");
  assert.equal(storageGit("branch", "--show-current"), branchStart);
  assert.equal(existsSync(join(storagePractice, "branch-note.txt")), false);
  storageGit("switch", "notes-experiment");
  assert.equal(readFileSync(join(storagePractice, "branch-note.txt"), "utf8"), "This note belongs to my branch experiment.\n");
  // A dirty edit that would be lost must block an ordinary switch.
  writeFileSync(join(storagePractice, "branch-note.txt"), "An unfinished edit\n");
  assert.throws(() => storageGit("switch", branchStart), error => error.status !== 0);
  assert.equal(readFileSync(join(storagePractice, "branch-note.txt"), "utf8"), "An unfinished edit\n");
  writeFileSync(join(storagePractice, "branch-note.txt"), "This note belongs to my branch experiment.\n");
  // Compatible changes can follow the switch without being committed.
  writeFileSync(join(storagePractice, "notes.txt"), `${fourLines}\nAn unfinished note\n`);
  storageGit("switch", "-");
  assert.equal(readFileSync(join(storagePractice, "notes.txt"), "utf8"), `${fourLines}\nAn unfinished note\n`);
  writeFileSync(join(storagePractice, "notes.txt"), `${fourLines}\n`);
  storageGit("branch", "-m", "notes-experiment", "notes-draft");
  assert.equal(storageGit("rev-parse", "notes-draft"), experimentTip);
  assert.equal(storageGit("branch", "--show-current"), branchStart);
  storageGit("branch", "spare-notes");
  assert.equal(storageGit("branch", "--show-current"), branchStart);
  storageGit("branch", "-d", "spare-notes");
  assert.throws(() => storageGit("branch", "-d", "notes-draft"), error => error.status !== 0);
  assert.equal(storageGit("rev-parse", "notes-draft"), experimentTip);
  assert.equal(storageGit("branch", "-r"), "");
  assert.match(storageGit("branch", "-a"), /notes-draft/);
  assert.equal(storageGit("status", "--porcelain"), "");
  assert.equal(storageGit("rev-parse", "HEAD"), storageTip);

  // Continue the branch exercise through fast-forward and diverged merges.
  assert.match(storageGit("merge", "--ff-only", "notes-draft"), /Fast-forward/);
  assert.equal(storageGit("rev-parse", "HEAD"), experimentTip);
  assert.equal(storageGit("rev-parse", "notes-draft"), experimentTip);
  assert.equal(storageGit("rev-list", "--count", "HEAD"), "5");
  assert.ok(existsSync(join(storagePractice, "branch-note.txt")));
  storageGit("switch", "-c", "merge-example");
  writeFileSync(join(storagePractice, "merge-plan.txt"), "Plan a merge example.\n");
  storageGit("add", "merge-plan.txt");
  storageGit("commit", "-m", "Add merge plan");
  const planTip = storageGit("rev-parse", "HEAD");
  storageGit("switch", "-");
  assert.equal(storageGit("branch", "--show-current"), branchStart);
  writeFileSync(join(storagePractice, "merge-summary.txt"), "Combine two lines of work.\n");
  storageGit("add", "merge-summary.txt");
  storageGit("commit", "-m", "Add merge summary");
  const summaryTip = storageGit("rev-parse", "HEAD");
  assert.equal(storageGit("merge-base", "HEAD", "merge-example"), experimentTip);
  assert.throws(() => storageGit("merge", "--ff-only", "merge-example"), error => error.status !== 0);
  assert.equal(storageGit("rev-parse", "HEAD"), summaryTip);
  storageGit("merge", "--no-ff", "--no-edit", "merge-example");
  const mergedTip = storageGit("rev-parse", "HEAD");
  assert.equal(storageGit("show", "-s", "--format=%P", "HEAD"), `${summaryTip} ${planTip}`);
  assert.equal(storageGit("rev-parse", "merge-example"), planTip);
  assert.equal(storageGit("rev-parse", "notes-draft"), experimentTip);
  assert.equal(storageGit("rev-list", "--count", "HEAD"), "8");
  assert.equal(readFileSync(join(storagePractice, "merge-plan.txt"), "utf8"), "Plan a merge example.\n");
  assert.equal(readFileSync(join(storagePractice, "merge-summary.txt"), "utf8"), "Combine two lines of work.\n");
  const mergedGraph = storageGit("log", "--oneline", "--graph", "--parents", "-4");
  assert.match(mergedGraph, /Add merge plan/);
  assert.match(mergedGraph, /Add merge summary/);
  assert.match(storageGit("merge", "merge-example"), /Already up to date/);
  assert.equal(storageGit("rev-parse", "HEAD"), mergedTip);
  assert.equal(storageGit("status", "--porcelain"), "");

  // Replay two local commits onto a new base while preserving the original merged branch.
  storageGit("switch", "-c", "rebase-work");
  writeFileSync(join(storagePractice, "rebase-note.txt"), "Draft a local change.\n");
  storageGit("add", "rebase-note.txt");
  storageGit("commit", "-m", "Draft a local note");
  const oldDraft = storageGit("rev-parse", "HEAD");
  writeFileSync(join(storagePractice, "rebase-note.txt"), "Draft a local change.\nRefine the local change.\n");
  storageGit("add", "rebase-note.txt");
  storageGit("commit", "-m", "Refine the local note");
  const oldRefinement = storageGit("rev-parse", "HEAD");
  storageGit("switch", "-");
  assert.equal(storageGit("rev-parse", "HEAD"), mergedTip);
  storageGit("switch", "-c", "rebase-base");
  writeFileSync(join(storagePractice, "base-update.txt"), "The base has a new update.\n");
  storageGit("add", "base-update.txt");
  storageGit("commit", "-m", "Add a base update");
  const rebaseBase = storageGit("rev-parse", "HEAD");
  storageGit("switch", "rebase-work");
  assert.equal(storageGit("rev-parse", "HEAD~1", "HEAD"), `${oldDraft}\n${oldRefinement}`);
  storageGit("rebase", "rebase-base");
  assert.equal(storageGit("branch", "--show-current"), "rebase-work");
  const newDraft = storageGit("rev-parse", "HEAD~1");
  const newRefinement = storageGit("rev-parse", "HEAD");
  assert.notEqual(newDraft, oldDraft);
  assert.notEqual(newRefinement, oldRefinement);
  assert.equal(storageGit("show", "-s", "--format=%P", newDraft), rebaseBase);
  assert.equal(storageGit("show", "-s", "--format=%P", newRefinement), newDraft);
  assert.equal(storageGit("rev-parse", "HEAD~2", "rebase-base"), `${rebaseBase}\n${rebaseBase}`);
  assert.equal(storageGit("rev-parse", branchStart), mergedTip);
  assert.equal(storageGit("rev-list", "--count", "HEAD"), "11");
  assert.equal(storageGit("log", "--format=%s", "-3"), "Refine the local note\nDraft a local note\nAdd a base update");
  assert.equal(readFileSync(join(storagePractice, "rebase-note.txt"), "utf8"), "Draft a local change.\nRefine the local change.\n");
  assert.equal(readFileSync(join(storagePractice, "base-update.txt"), "utf8"), "The base has a new update.\n");
  assert.equal(storageGit("status", "--porcelain"), "");

  // Compare the reset modes only on the disposable practice branch.
  const draftText = "Draft a local change.\n";
  const refinedText = `${draftText}Refine the local change.\n`;
  storageGit("switch", "-c", "reset-practice");
  storageGit("reset", "--soft", "HEAD~1");
  assert.equal(storageGit("rev-parse", "HEAD"), newDraft);
  assert.equal(storageGit("rev-parse", "rebase-work"), newRefinement);
  assert.equal(storageGit("show", ":rebase-note.txt"), refinedText.trim());
  assert.equal(readFileSync(join(storagePractice, "rebase-note.txt"), "utf8"), refinedText);
  assert.equal(storageGit("status", "--porcelain"), "M  rebase-note.txt");
  storageGit("reset");
  assert.equal(storageGit("rev-parse", "HEAD"), newDraft);
  assert.equal(storageGit("show", ":rebase-note.txt"), draftText.trim());
  assert.equal(readFileSync(join(storagePractice, "rebase-note.txt"), "utf8"), refinedText);
  assert.equal(storageGit("status", "--porcelain"), "M rebase-note.txt");
  storageGit("reset", "--hard", "HEAD");
  assert.equal(readFileSync(join(storagePractice, "rebase-note.txt"), "utf8"), draftText);
  assert.equal(storageGit("status", "--porcelain"), "");
  storageGit("switch", "rebase-work");
  assert.equal(readFileSync(join(storagePractice, "rebase-note.txt"), "utf8"), refinedText);
  assert.equal(storageGit("rev-parse", "HEAD"), newRefinement);
  assert.equal(storageGit("rev-parse", "reset-practice"), newDraft);
  assert.equal(storageGit("rev-list", "--count", "HEAD"), "11");

  // Verify soft reset preserves existing unstaged edits, not just the clean-start example.
  storageGit("switch", "-c", "reset-check");
  writeFileSync(join(storagePractice, "rebase-note.txt"), `${refinedText}Unstaged test edit\n`);
  storageGit("reset", "--soft", "HEAD~1");
  assert.equal(storageGit("show", ":rebase-note.txt"), refinedText.trim());
  assert.equal(readFileSync(join(storagePractice, "rebase-note.txt"), "utf8"), `${refinedText}Unstaged test edit\n`);
  assert.equal(storageGit("status", "--porcelain"), "MM rebase-note.txt");
  writeFileSync(join(storagePractice, "untracked-check.txt"), "Unrelated\n");
  storageGit("reset", "--hard", "HEAD");
  assert.equal(readFileSync(join(storagePractice, "untracked-check.txt"), "utf8"), "Unrelated\n");
  unlinkSync(join(storagePractice, "untracked-check.txt"));
  // An untracked path obstructing restoration of a tracked file can be overwritten.
  storageGit("rm", "rebase-note.txt");
  storageGit("commit", "-m", "Remove test file for obstruction check");
  writeFileSync(join(storagePractice, "rebase-note.txt"), "Untracked obstruction\n");
  storageGit("reset", "--hard", "HEAD~1");
  assert.equal(readFileSync(join(storagePractice, "rebase-note.txt"), "utf8"), draftText);
  storageGit("switch", "rebase-work");
  assert.equal(storageGit("status", "--porcelain"), "");

  // Fetch from the disposable source into a separate empty receiving repository.
  const receiver = join(practice, "remote-practice");
  mkdirSync(receiver);
  const receiverGit = (...args) => execFileSync("git", args, { cwd: receiver, encoding: "utf8", env: configEnv, stdio: "pipe" }).trim();
  receiverGit("init");
  const receiverHead = receiverGit("symbolic-ref", "HEAD");
  receiverGit("remote", "add", "origin", "../storage-demo");
  assert.match(receiverGit("remote", "-v"), /origin\s+\.\.\/storage-demo \(fetch\)/);
  assert.match(receiverGit("remote", "-v"), /origin\s+\.\.\/storage-demo \(push\)/);
  assert.equal(receiverGit("branch", "-r"), "");
  receiverGit("fetch", "origin");
  assert.equal(receiverGit("rev-parse", "origin/rebase-work"), newRefinement);
  assert.equal(receiverGit("symbolic-ref", "HEAD"), receiverHead);
  assert.throws(() => receiverGit("rev-parse", "--verify", "HEAD"), error => error.status !== 0);
  assert.match(receiverGit("log", "--oneline", "-3", "origin/rebase-work"), /Refine the local note/);
  assert.equal(receiverGit("log", "--format=%s", "-3", "origin/rebase-work"), "Refine the local note\nDraft a local note\nAdd a base update");
  assert.equal(receiverGit("cat-file", "-p", "origin/rebase-work:rebase-note.txt"), refinedText.trim());
  assert.equal(existsSync(join(receiver, "rebase-note.txt")), false);
  assert.match(receiverGit("status"), /No commits yet/);
  assert.equal(receiverGit("ls-files"), "");
  receiverGit("remote", "remove", "origin");
  assert.equal(receiverGit("remote", "-v"), "");
  assert.equal(receiverGit("branch", "-r"), "");
  assert.equal(storageGit("rev-parse", "HEAD"), newRefinement);
  assert.equal(storageGit("status", "--porcelain"), "");
  assert.equal(readFileSync(join(storagePractice, "rebase-note.txt"), "utf8"), refinedText);

  // Verify the publishing workflow against a local bare remote, without GitHub access.
  const hosted = join(practice, "github-host.git");
  const publisher = join(practice, "github-practice");
  const reviewer = join(practice, "github-reviewer");
  const githubGit = (cwd, ...args) => execFileSync("git", args, { cwd, encoding: "utf8", env: configEnv, stdio: "pipe" }).trim();
  githubGit(practice, "init", "--bare", "--initial-branch=main", hosted);
  mkdirSync(publisher);
  const publishGit = (...args) => githubGit(publisher, ...args);
  publishGit("init", "-b", "main");
  for (const [key, value] of [["user.name", "Course Check"], ["user.email", "course@example.test"], ["core.autocrlf", "false"], ["commit.gpgSign", "false"], ["core.hooksPath", "disabled-hooks"]]) {
    publishGit("config", key, value);
  }
  const initialReadme = "# GitHub practice\n";
  const reviewedReadme = `${initialReadme}This repository is for Git practice.\n`;
  writeFileSync(join(publisher, "README.md"), initialReadme);
  publishGit("add", "README.md");
  publishGit("commit", "-m", "Start GitHub practice");
  const publishedStart = publishGit("rev-parse", "HEAD");
  publishGit("remote", "add", "origin", hosted);
  publishGit("push", "-u", "origin", "main");
  assert.equal(githubGit(hosted, "rev-parse", "main"), publishedStart);
  assert.equal(publishGit("rev-parse", "--abbrev-ref", "main@{upstream}"), "origin/main");
  assert.match(publishGit("branch", "-vv"), /\[origin\/main\]/);
  publishGit("branch", "--unset-upstream", "main");
  publishGit("push", "origin", "main");
  assert.throws(() => publishGit("rev-parse", "--abbrev-ref", "main@{upstream}"), error => error.status !== 0);
  publishGit("branch", "--set-upstream-to=origin/main", "main");
  publishGit("switch", "-c", "improve-readme");
  writeFileSync(join(publisher, "README.md"), reviewedReadme);
  publishGit("add", "README.md");
  publishGit("commit", "-m", "Describe the practice repository");
  const featureTip = publishGit("rev-parse", "HEAD");
  publishGit("push", "-u", "origin", "improve-readme");
  assert.equal(publishGit("rev-parse", "--abbrev-ref", "improve-readme@{upstream}"), "origin/improve-readme");
  assert.equal(githubGit(hosted, "rev-parse", "improve-readme"), featureTip);
  assert.equal(githubGit(hosted, "rev-parse", "main"), publishedStart, "Publishing a feature must not merge it");
  // Represent the reviewed merge with another checkout; this does not test GitHub's UI.
  githubGit(practice, "clone", hosted, reviewer);
  const reviewGit = (...args) => githubGit(reviewer, ...args);
  for (const [key, value] of [["user.name", "Course Check"], ["user.email", "course@example.test"], ["core.autocrlf", "false"], ["commit.gpgSign", "false"], ["core.hooksPath", "disabled-hooks"]]) {
    reviewGit("config", key, value);
  }
  reviewGit("merge", "--no-ff", "--no-edit", "origin/improve-readme");
  reviewGit("push", "origin", "main");
  const reviewedTip = reviewGit("rev-parse", "HEAD");
  assert.equal(publishGit("rev-parse", "main"), publishedStart, "The hosted merge must not automatically change local main");
  publishGit("switch", "main");
  publishGit("pull", "--ff-only");
  assert.equal(publishGit("rev-parse", "HEAD"), reviewedTip);
  assert.equal(publishGit("status", "--porcelain"), "");
  assert.equal(readFileSync(join(publisher, "README.md"), "utf8"), reviewedReadme);
  assert.match(publishGit("branch", "-vv"), /\[origin\/main\]/);
  publishGit("push", "origin", "--delete", "improve-readme");
  assert.throws(() => githubGit(hosted, "rev-parse", "--verify", "refs/heads/improve-readme"), error => error.status !== 0);
  assert.equal(publishGit("rev-parse", "improve-readme"), featureTip, "Remote deletion must preserve the local branch");
  assert.equal(githubGit(hosted, "show", "main:README.md"), reviewedReadme.trim());
  // An explicitly named pull still integrates into the current branch, not local main.
  publishGit("switch", "improve-readme");
  publishGit("pull", "--ff-only", "origin", "main");
  assert.equal(publishGit("branch", "--show-current"), "improve-readme");
  assert.equal(publishGit("rev-parse", "HEAD"), reviewedTip);
  // Fast-forward-only integration must refuse a real divergence without losing local work.
  publishGit("switch", "-c", "pull-refusal");
  publishGit("commit", "--allow-empty", "-m", "Keep a local practice commit");
  const localOnlyTip = publishGit("rev-parse", "HEAD");
  reviewGit("commit", "--allow-empty", "-m", "Add a remote practice commit");
  reviewGit("push", "origin", "main");
  assert.throws(() => publishGit("pull", "--ff-only", "origin", "main"), error => error.status !== 0);
  assert.equal(publishGit("rev-parse", "HEAD"), localOnlyTip);
  assert.equal(publishGit("status", "--porcelain"), "");

  // Continue Gitignore from the local main branch left by the publishing exercise.
  publishGit("switch", "main");
  publishGit("config", "core.excludesFile", "");
  assert.equal(publishGit("rev-parse", "HEAD"), reviewedTip);
  const reportOriginal = "Generated practice report.\n";
  const reportUpdated = `${reportOriginal}Updated practice report.\n`;
  writeFileSync(join(publisher, "report.txt"), reportOriginal);
  publishGit("add", "report.txt");
  publishGit("commit", "-m", "Record a sample report");
  const rootIgnore = "# Practice rules\n*.txt\n!names.txt\n/main.py\nnode_modules/\n.env\nsecure/\n";
  const nestedIgnore = "!guide.txt\n*.tmp\n";
  writeFileSync(join(publisher, ".gitignore"), rootIgnore);
  mkdirSync(join(publisher, "docs"));
  writeFileSync(join(publisher, "docs", ".gitignore"), nestedIgnore);
  const ignoredSamples = ["scratch.txt", "main.py", "docs/draft.txt", "docs/debug.tmp"];
  const eligibleSamples = ["names.txt", "docs/main.py", "docs/guide.txt", "debug.tmp"];
  for (const path of [...ignoredSamples, ...eligibleSamples]) writeFileSync(join(publisher, path), "Practice file.\n");
  const ordinaryStatus = publishGit("status", "--short", "--untracked-files=all").split("\n");
  const ignoredStatus = publishGit("status", "--short", "--ignored", "--untracked-files=all").split("\n");
  for (const path of ignoredSamples) {
    assert.ok(!ordinaryStatus.includes(`?? ${path}`), `${path} is hidden by ordinary status`);
    assert.ok(ignoredStatus.includes(`!! ${path}`), `${path} is explicitly shown as ignored`);
  }
  for (const path of eligibleSamples) assert.ok(ordinaryStatus.includes(`?? ${path}`), `${path} remains eligible`);
  assert.equal(publishGit("check-ignore", "-v", "scratch.txt", "docs/debug.tmp", "docs/guide.txt"), ".gitignore:2:*.txt\tscratch.txt\ndocs/.gitignore:2:*.tmp\tdocs/debug.tmp\ndocs/.gitignore:1:!guide.txt\tdocs/guide.txt");
  // Verify the rule-order and excluded-parent examples before restoring the exercise rules.
  writeFileSync(join(publisher, ".gitignore"), "!names.txt\n*.txt\n");
  assert.equal(publishGit("check-ignore", "names.txt"), "names.txt");
  writeFileSync(join(publisher, ".gitignore"), "secure/\n!secure/example.txt\n");
  mkdirSync(join(publisher, "secure"));
  writeFileSync(join(publisher, "secure", "example.txt"), "Practice file.\n");
  assert.match(publishGit("check-ignore", "-v", "secure/example.txt"), /^\.gitignore:1:secure\//);
  writeFileSync(join(publisher, ".gitignore"), rootIgnore);
  assert.equal(publishGit("check-ignore", "node_modules/example.js", "docs/node_modules/example.js", ".env"), "node_modules/example.js\ndocs/node_modules/example.js\n.env");
  writeFileSync(join(publisher, "report.txt"), reportUpdated);
  assert.equal(publishGit("status", "--short", "--", "report.txt"), "M report.txt", "Tracked changes remain visible despite matching *.txt");
  publishGit("rm", "--cached", "report.txt");
  assert.equal(readFileSync(join(publisher, "report.txt"), "utf8"), reportUpdated);
  publishGit("add", ".");
  const stagedIgnoreChanges = publishGit("diff", "--cached", "--name-status").split("\n");
  assert.equal(stagedIgnoreChanges.length, 7);
  assert.ok(stagedIgnoreChanges.includes("D\treport.txt"));
  for (const path of [".gitignore", "docs/.gitignore", ...eligibleSamples]) assert.ok(stagedIgnoreChanges.includes(`A\t${path}`));
  assert.equal(publishGit("ls-files", "report.txt"), "", "Ordinary add must not re-add the ignored report");
  publishGit("commit", "-m", "Add ignore rules for practice files");
  assert.equal(publishGit("status", "--porcelain"), "");
  assert.equal(publishGit("rev-list", "--count", `${reviewedTip}..HEAD`), "2");
  assert.equal(publishGit("ls-files").split("\n").length, 7, "README plus the six practice additions remain tracked");
  assert.equal(publishGit("show", "HEAD~1:report.txt"), reportOriginal.trim());
  assert.equal(readFileSync(join(publisher, "report.txt"), "utf8"), reportUpdated);
  assert.equal(readFileSync(join(publisher, "README.md"), "utf8"), reviewedReadme);
  for (const path of ignoredSamples) assert.ok(existsSync(join(publisher, path)), "Ignored samples remain on disk");

  // Model the fork workflow with two independent local remotes, without hosted mutations.
  const originalSeed = join(practice, "fork-original-seed");
  const originalRemote = join(practice, "fork-original.git");
  const personalFork = join(practice, "fork-personal.git");
  const forkPractice = join(practice, "fork-practice");
  mkdirSync(originalSeed);
  const originalGit = (...args) => githubGit(originalSeed, ...args);
  originalGit("init", "-b", "main");
  const configureForkIdentity = cwd => {
    for (const [key, value] of [["user.name", "Course Check"], ["user.email", "course@example.test"], ["core.autocrlf", "false"], ["commit.gpgSign", "false"], ["core.hooksPath", "disabled-hooks"]]) {
      githubGit(cwd, "config", key, value);
    }
  };
  configureForkIdentity(originalSeed);
  writeFileSync(join(originalSeed, "README.md"), "Fork workflow fixture.\n");
  originalGit("add", "README.md");
  originalGit("commit", "-m", "Start original practice project");
  const originalStart = originalGit("rev-parse", "HEAD");
  githubGit(practice, "clone", "--bare", originalSeed, originalRemote);
  githubGit(practice, "clone", "--bare", originalRemote, personalFork);
  githubGit(practice, "clone", "-b", "main", personalFork, forkPractice);
  configureForkIdentity(forkPractice);
  const forkGit = (...args) => githubGit(forkPractice, ...args);
  assert.equal(forkGit("remote", "get-url", "origin").replaceAll("\\", "/"), personalFork.replaceAll("\\", "/"));
  assert.equal(forkGit("show", "HEAD:README.md"), "Fork workflow fixture.");
  forkGit("remote", "add", "upstream", originalRemote);
  assert.equal(forkGit("remote", "get-url", "upstream"), originalRemote);
  assert.equal(forkGit("rev-parse", "--abbrev-ref", "main@{upstream}"), "origin/main");
  // A later original-project update must pass through both local main and the fork.
  writeFileSync(join(originalSeed, "update.md"), "A later original-project update.\n");
  originalGit("add", "update.md");
  originalGit("commit", "-m", "Update the original project");
  originalGit("push", originalRemote, "main");
  const originalUpdate = originalGit("rev-parse", "HEAD");
  forkGit("fetch", "upstream");
  assert.equal(forkGit("rev-parse", "upstream/main"), originalUpdate);
  assert.equal(forkGit("rev-parse", "main"), originalStart, "Fetching must not advance local main");
  forkGit("switch", "main");
  forkGit("merge", "--ff-only", "upstream/main");
  assert.equal(forkGit("rev-parse", "main"), originalUpdate);
  assert.equal(githubGit(personalFork, "rev-parse", "main"), originalStart, "Local integration must not update the hosted fork");
  forkGit("push", "origin", "main");
  assert.equal(githubGit(personalFork, "rev-parse", "main"), originalUpdate);
  assert.equal(forkGit("rev-parse", "--abbrev-ref", "main@{upstream}"), "origin/main");
  forkGit("switch", "-c", "add-fork-note");
  const forkNote = "I can prepare a change in my own fork.\n";
  writeFileSync(join(forkPractice, "fork-note.md"), forkNote);
  forkGit("add", "fork-note.md");
  forkGit("commit", "-m", "Add a fork practice note");
  forkGit("push", "-u", "origin", "add-fork-note");
  const forkFeature = forkGit("rev-parse", "HEAD");
  assert.equal(githubGit(personalFork, "rev-parse", "add-fork-note"), forkFeature);
  assert.equal(forkGit("rev-parse", "--abbrev-ref", "add-fork-note@{upstream}"), "origin/add-fork-note");
  assert.equal(githubGit(personalFork, "rev-parse", "main"), originalUpdate);
  assert.equal(githubGit(originalRemote, "rev-parse", "main"), originalUpdate, "A fork push must not change the original");
  assert.throws(() => githubGit(originalRemote, "rev-parse", "--verify", "refs/heads/add-fork-note"), error => error.status !== 0);
  assert.equal(forkGit("diff", "--name-only", "upstream/main...add-fork-note"), "fork-note.md");
  forkGit("switch", "main");
  assert.equal(forkGit("status", "--porcelain"), "");
  assert.equal(existsSync(join(forkPractice, "fork-note.md")), false);
  assert.equal(forkGit("show", "add-fork-note:fork-note.md"), forkNote.trim());

  // Recover a committed file from local reference history after a controlled reset.
  const reflogBase = forkGit("rev-parse", "main");
  assert.equal(forkGit("status", "--porcelain"), "");
  forkGit("switch", "main");
  forkGit("switch", "-c", "reflog-practice");
  const recoveryContents = "A note worth recovering.\n";
  writeFileSync(join(forkPractice, "recovery-note.md"), recoveryContents);
  forkGit("add", "recovery-note.md");
  forkGit("commit", "-m", "Add a recovery note");
  const lostReflogCommit = forkGit("rev-parse", "HEAD");
  assert.equal(forkGit("status", "--porcelain"), "");
  forkGit("reset", "--hard", "HEAD~1");
  assert.equal(forkGit("rev-parse", "HEAD"), reflogBase);
  assert.equal(forkGit("rev-parse", "main"), reflogBase);
  assert.equal(existsSync(join(forkPractice, "recovery-note.md")), false);
  assert.doesNotMatch(forkGit("log", "--format=%s", "-3"), /Add a recovery note/);
  assert.match(forkGit("reflog", "-4"), /HEAD@\{0\}: reset: moving to HEAD~1/);
  assert.match(forkGit("reflog", "-4"), /HEAD@\{1\}: commit: Add a recovery note/);
  assert.equal(forkGit("rev-parse", "HEAD@{0}"), reflogBase);
  assert.equal(forkGit("rev-parse", "HEAD@{1}"), lostReflogCommit);
  assert.notEqual(forkGit("rev-parse", "HEAD@{1}"), forkGit("rev-parse", "HEAD~1"));
  assert.equal(forkGit("rev-parse", "reflog-practice@{1}"), lostReflogCommit);
  const recoveredCommitObject = forkGit("cat-file", "-p", lostReflogCommit);
  assert.match(recoveredCommitObject, /Add a recovery note$/);
  const recoveredTreeId = recoveredCommitObject.match(/^tree ([0-9a-f]+)$/m)?.[1];
  assert.ok(recoveredTreeId, "The located commit provides a tree identifier");
  const recoveredTreeObject = forkGit("cat-file", "-p", recoveredTreeId);
  const recoveredBlobId = recoveredTreeObject.match(/^100644 blob ([0-9a-f]+)\trecovery-note\.md$/m)?.[1];
  assert.ok(recoveredBlobId, "The tree provides the practice file's blob identifier");
  assert.equal(forkGit("cat-file", "-p", recoveredBlobId), recoveryContents.trim());
  assert.equal(existsSync(join(forkPractice, "recovery-note.md")), false, "Inspecting objects must not recreate the working file");
  assert.equal(forkGit("rev-parse", "HEAD@{1}"), lostReflogCommit, "Read-only inspection leaves the selector unchanged");
  writeFileSync(join(forkPractice, "recovery-note.md"), recoveryContents);
  forkGit("add", "recovery-note.md");
  forkGit("commit", "-m", "Restore the recovery note");
  const restoredReflogCommit = forkGit("rev-parse", "HEAD");
  assert.notEqual(restoredReflogCommit, lostReflogCommit);
  assert.equal(forkGit("show", "HEAD:recovery-note.md"), recoveryContents.trim());
  assert.equal(forkGit("rev-list", "--count", `${reflogBase}..HEAD`), "1");
  assert.doesNotMatch(forkGit("log", "--format=%s"), /Add a recovery note/);
  assert.match(forkGit("reflog", "-4"), /commit: Add a recovery note/);
  assert.equal(forkGit("rev-parse", "HEAD@{1}"), reflogBase, "A new commit shifts the numbered entry");
  forkGit("switch", "main");
  assert.equal(forkGit("rev-parse", "main"), reflogBase);
  assert.equal(forkGit("rev-parse", "HEAD@{1}"), restoredReflogCommit, "Switching branches records another HEAD entry");
  assert.equal(forkGit("rev-parse", "add-fork-note"), forkFeature);
  assert.equal(forkGit("status", "--porcelain"), "");
  assert.equal(existsSync(join(forkPractice, "recovery-note.md")), false);
  assert.equal(forkGit("cat-file", "-p", recoveredBlobId), recoveryContents.trim());
  const reflogClone = join(practice, "reflog-clone");
  githubGit(practice, "clone", "--no-local", forkPractice, reflogClone);
  const cloneReflog = githubGit(reflogClone, "reflog", "show", "--all", "--format=%H %gs");
  assert.doesNotMatch(cloneReflog, /reset: moving to HEAD~1|commit: Add a recovery note/);
  assert.ok(!cloneReflog.includes(lostReflogCommit), "Cloning must not copy the source's recorded reference updates");

  // Resolve the same competing edits by merge and rebase without moving main.
  forkGit("config", "merge.conflictStyle", "merge");
  forkGit("config", "rerere.enabled", "false");
  const meetingStart = "Activities: introduction.\n";
  const meetingDemo = "Activities: introduction and a demo.\n";
  const meetingQuestions = "Activities: introduction and questions.\n";
  const meetingResolved = "Activities: introduction, a demo, and questions.\n";
  const meetingPath = join(forkPractice, "meeting.md");
  forkGit("switch", "-c", "conflict-base");
  writeFileSync(meetingPath, meetingStart);
  forkGit("add", "meeting.md");
  forkGit("commit", "-m", "Start a session plan");
  const conflictAncestor = forkGit("rev-parse", "HEAD");
  forkGit("switch", "-c", "conflict-topic");
  writeFileSync(meetingPath, meetingDemo);
  forkGit("add", "meeting.md");
  forkGit("commit", "-m", "Add a session demo");
  const conflictTopicTip = forkGit("rev-parse", "HEAD");
  forkGit("switch", "conflict-base");
  writeFileSync(meetingPath, meetingQuestions);
  forkGit("add", "meeting.md");
  forkGit("commit", "-m", "Add session questions");
  const conflictBaseTip = forkGit("rev-parse", "HEAD");
  forkGit("branch", "conflict-replay", "conflict-topic");
  forkGit("switch", "-c", "conflict-merge");
  const expectMeetingConflict = action => assert.throws(action, error => error.status !== 0 && /CONFLICT.*meeting\.md/.test(error.stdout));
  expectMeetingConflict(() => forkGit("merge", "conflict-topic"));
  assert.equal(forkGit("branch", "--show-current"), "conflict-merge");
  assert.equal(forkGit("rev-parse", "HEAD"), conflictBaseTip);
  assert.equal(forkGit("diff", "--name-only", "--diff-filter=U"), "meeting.md");
  assert.match(forkGit("status"), /both modified:\s+meeting\.md/);
  const meetingMarkers = `<<<<<<< HEAD\n${meetingQuestions}=======\n${meetingDemo}>>>>>>> conflict-topic\n`;
  assert.equal(readFileSync(meetingPath, "utf8"), meetingMarkers);
  forkGit("checkout", "--ours", "--", "meeting.md");
  assert.equal(readFileSync(meetingPath, "utf8"), meetingQuestions);
  assert.equal(forkGit("diff", "--name-only", "--diff-filter=U"), "meeting.md", "Choosing a version does not stage it");
  forkGit("checkout", "--theirs", "--", "meeting.md");
  assert.equal(readFileSync(meetingPath, "utf8"), meetingDemo);
  forkGit("merge", "--abort");
  assert.equal(forkGit("rev-parse", "HEAD"), conflictBaseTip);
  assert.equal(readFileSync(meetingPath, "utf8"), meetingQuestions);
  expectMeetingConflict(() => forkGit("merge", "conflict-topic"));
  // A staged marker is still rejected by the advertised review command.
  forkGit("add", "meeting.md");
  assert.throws(() => forkGit("diff", "--cached", "--check"), error => error.status !== 0 && /conflict marker/.test(error.stdout));
  writeFileSync(meetingPath, meetingResolved);
  forkGit("add", "meeting.md");
  assert.equal(forkGit("diff", "--cached", "--check"), "");
  assert.equal(forkGit("diff", "--name-only", "--diff-filter=U"), "");
  assert.match(forkGit("status"), /All conflicts fixed but you are still merging/);
  forkGit("commit", "-m", "Combine the session activities");
  assert.equal(forkGit("show", "-s", "--format=%P", "HEAD"), `${conflictBaseTip} ${conflictTopicTip}`);
  assert.equal(forkGit("show", "HEAD:meeting.md"), meetingResolved.trim());
  forkGit("switch", "conflict-replay");
  expectMeetingConflict(() => forkGit("rebase", "conflict-base"));
  assert.equal(forkGit("branch", "--show-current"), "", "A paused replay has detached HEAD");
  assert.match(forkGit("status"), /rebase in progress/);
  forkGit("checkout", "--ours", "--", "meeting.md");
  assert.equal(readFileSync(meetingPath, "utf8"), meetingQuestions, "Rebase ours is the base-side version here");
  forkGit("checkout", "--theirs", "--", "meeting.md");
  assert.equal(readFileSync(meetingPath, "utf8"), meetingDemo, "Rebase theirs is the replayed topic version");
  forkGit("rebase", "--abort");
  assert.equal(forkGit("rev-parse", "HEAD"), conflictTopicTip);
  assert.equal(forkGit("branch", "--show-current"), "conflict-replay");
  expectMeetingConflict(() => forkGit("rebase", "conflict-base"));
  writeFileSync(meetingPath, meetingResolved);
  forkGit("add", "meeting.md");
  assert.equal(forkGit("diff", "--cached", "--check"), "");
  forkGit("-c", "core.editor=true", "rebase", "--continue");
  assert.equal(forkGit("branch", "--show-current"), "conflict-replay");
  assert.equal(forkGit("rev-parse", "HEAD^"), conflictBaseTip);
  assert.notEqual(forkGit("rev-parse", "HEAD"), conflictTopicTip);
  assert.equal(forkGit("show", "HEAD:meeting.md"), meetingResolved.trim());
  assert.equal(forkGit("rev-parse", "conflict-topic"), conflictTopicTip);
  assert.equal(forkGit("rev-parse", "conflict-base"), conflictBaseTip);
  // Equivalent changes can be skipped without dropping the actual demo requirement.
  forkGit("switch", "-c", "equivalent-demo", conflictAncestor);
  forkGit("cherry-pick", conflictTopicTip);
  forkGit("commit", "--amend", "-m", "Record an equivalent demo proposal");
  assert.notEqual(forkGit("rev-parse", "HEAD"), conflictTopicTip);
  forkGit("rebase", "conflict-topic");
  assert.equal(forkGit("rev-parse", "HEAD"), conflictTopicTip);
  assert.equal(readFileSync(meetingPath, "utf8"), meetingDemo);
  // Opt-in rerere reuses the file resolution but leaves staging to the reviewer.
  forkGit("config", "--local", "rerere.enabled", "true");
  forkGit("config", "--local", "rerere.autoupdate", "false");
  forkGit("switch", "-c", "resolution-recording", "conflict-base");
  expectMeetingConflict(() => forkGit("merge", "conflict-topic"));
  writeFileSync(meetingPath, meetingResolved);
  forkGit("add", "meeting.md");
  forkGit("commit", "-m", "Record the reviewed resolution");
  forkGit("switch", "-c", "resolution-reuse", "conflict-base");
  expectMeetingConflict(() => forkGit("merge", "conflict-topic"));
  assert.equal(readFileSync(meetingPath, "utf8"), meetingResolved);
  assert.equal(forkGit("diff", "--name-only", "--diff-filter=U"), "meeting.md", "Rerere without autoupdate does not stage the reused result");
  forkGit("add", "meeting.md");
  forkGit("commit", "-m", "Accept the reviewed reused resolution");
  forkGit("switch", "main");
  assert.equal(forkGit("rev-parse", "main"), reflogBase);
  assert.equal(forkGit("rev-parse", "reflog-practice"), restoredReflogCommit);
  assert.equal(forkGit("rev-parse", "add-fork-note"), forkFeature);
  assert.equal(forkGit("status", "--porcelain"), "");
  assert.equal(existsSync(meetingPath), false);

  // Exercise the actual interactive squash using temporary noninteractive editors.
  forkGit("switch", "-c", "squash-practice");
  const checklistVersions = [
    "# Session checklist\n",
    "# Session checklist\n- Prepare a demo.\n",
    "# Session checklist\n- Prepare a demo.\n- Leave time for questions.\n",
  ];
  const checklistMessages = ["Start a session checklist", "Add the demo reminder", "Add the questions reminder"];
  const checklistCommitIds = [];
  for (let index = 0; index < checklistVersions.length; index++) {
    writeFileSync(join(forkPractice, "checklist.md"), checklistVersions[index]);
    forkGit("add", "checklist.md");
    forkGit("commit", "-m", checklistMessages[index]);
    checklistCommitIds.push(forkGit("rev-parse", "HEAD"));
  }
  assert.equal(forkGit("status", "--porcelain"), "");
  assert.equal(forkGit("rev-parse", "HEAD~3"), reflogBase);
  assert.equal(forkGit("rev-list", "--count", "main..HEAD"), "3");
  assert.equal(forkGit("log", "--format=%s", "-3"), [...checklistMessages].reverse().join("\n"));
  const checklistBefore = forkGit("rev-parse", "HEAD");
  const checklistTreeBefore = forkGit("rev-parse", "HEAD^{tree}");
  const squashSequenceEditor = join(practice, "squash-sequence-editor.cjs");
  const squashMessageEditor = join(practice, "squash-message-editor.cjs");
  const squashTodoRecord = join(practice, "squash-todo-record.txt");
  writeFileSync(squashSequenceEditor, [
    'const assert = require("node:assert/strict");',
    'const fs = require("node:fs");',
    'const todoPath = process.argv[2];',
    'const rows = fs.readFileSync(todoPath, "utf8").split(/\\r?\\n/);',
    'const entries = rows.filter(row => row.startsWith("pick "));',
    `assert.deepEqual(entries.map(row => row.replace(/^pick [0-9a-f]+ (?:# )?/, "")), ${JSON.stringify(checklistMessages)});`,
    'let seen = 0;',
    'const edited = rows.map(row => row.startsWith("pick ") && seen++ > 0 ? row.replace(/^pick /, "squash ") : row).join("\\n");',
    `fs.writeFileSync(${JSON.stringify(squashTodoRecord)}, edited);`,
    'fs.writeFileSync(todoPath, edited);',
  ].join("\n"));
  writeFileSync(squashMessageEditor, 'require("node:fs").writeFileSync(process.argv[2], "Prepare the session checklist\\n");\n');
  const quoteGitEditorPath = path => "'" + path.replaceAll("\\", "/").replaceAll("'", "'\\''") + "'";
  const squashEditorEnv = {
    ...configEnv,
    GIT_SEQUENCE_EDITOR: `${quoteGitEditorPath(process.execPath)} ${quoteGitEditorPath(squashSequenceEditor)}`,
    GIT_EDITOR: `${quoteGitEditorPath(process.execPath)} ${quoteGitEditorPath(squashMessageEditor)}`,
  };
  execFileSync("git", ["rebase", "-i", "HEAD~3"], { cwd: forkPractice, encoding: "utf8", env: squashEditorEnv, stdio: "pipe" });
  const recordedSquashActions = readFileSync(squashTodoRecord, "utf8").split("\n").filter(row => /^(pick|squash) /.test(row)).map(row => row.split(" ")[0]);
  assert.deepEqual(recordedSquashActions, ["pick", "squash", "squash"]);
  assert.equal(forkGit("branch", "--show-current"), "squash-practice");
  assert.equal(forkGit("log", "-1", "--format=%s"), "Prepare the session checklist");
  assert.equal(forkGit("rev-list", "--count", "main..HEAD"), "1");
  assert.equal(forkGit("rev-parse", "HEAD^"), reflogBase);
  assert.equal(forkGit("rev-parse", "HEAD^{tree}"), checklistTreeBefore);
  assert.equal(forkGit("diff", checklistBefore, "HEAD"), "", "Squashing must retain the final tracked contents");
  assert.ok(!checklistCommitIds.includes(forkGit("rev-parse", "HEAD")));
  assert.equal(readFileSync(join(forkPractice, "checklist.md"), "utf8"), checklistVersions[2]);
  assert.equal(forkGit("status", "--porcelain"), "");
  forkGit("switch", "main");
  assert.equal(forkGit("rev-parse", "main"), reflogBase);
  assert.equal(existsSync(join(forkPractice, "checklist.md")), false);
  assert.equal(forkGit("show", "squash-practice:checklist.md"), checklistVersions[2].trim());
  assert.equal(forkGit("show", "conflict-merge:meeting.md"), meetingResolved.trim());
  assert.equal(forkGit("show", "conflict-replay:meeting.md"), meetingResolved.trim());

  // Save and restore two independent drafts while preserving a pre-existing stash.
  writeFileSync(join(forkPractice, "older-draft.md"), "Keep this unrelated draft.\n");
  forkGit("stash", "push", "-u", "-m", "Existing draft to retain");
  const existingStashId = forkGit("rev-parse", "stash@{0}");
  forkGit("switch", "-c", "stash-practice", "squash-practice");
  const stashStart = forkGit("rev-parse", "HEAD");
  const setupChecklist = checklistVersions[2] + "- Check the projector.\n";
  const agendaDraft = "Discuss the demo order.\n";
  const guestDraft = "Invite a guest for questions.\n";
  const stashExcludeFile = join(forkPractice, ".git", "info", "exclude");
  const stashOriginalExcludes = readFileSync(stashExcludeFile, "utf8");
  writeFileSync(stashExcludeFile, stashOriginalExcludes + "\nstash-ignored.tmp\n");
  writeFileSync(join(forkPractice, "stash-ignored.tmp"), "Ignored fixture.\n");
  writeFileSync(join(forkPractice, "checklist.md"), setupChecklist);
  writeFileSync(join(forkPractice, "draft-agenda.md"), agendaDraft);
  forkGit("stash", "push", "-m", "Tracked-only scope check");
  assert.equal(readFileSync(join(forkPractice, "checklist.md"), "utf8"), checklistVersions[2]);
  assert.equal(existsSync(join(forkPractice, "draft-agenda.md")), true, "Default stash must leave untracked files behind");
  forkGit("stash", "pop");
  forkGit("stash", "push", "-u", "-m", "Draft the session setup");
  const setupStashId = forkGit("rev-parse", "stash@{0}");
  assert.equal(forkGit("rev-parse", "HEAD"), stashStart);
  assert.equal(readFileSync(join(forkPractice, "checklist.md"), "utf8"), checklistVersions[2]);
  assert.equal(existsSync(join(forkPractice, "draft-agenda.md")), false);
  assert.equal(existsSync(join(forkPractice, "stash-ignored.tmp")), true, "-u must leave ignored files behind");
  assert.equal(forkGit("status", "--porcelain"), "");
  forkGit("switch", "main");
  assert.equal(forkGit("rev-parse", "stash@{0}"), setupStashId, "Stashes remain available across branches");
  forkGit("switch", "stash-practice");
  writeFileSync(join(forkPractice, "guest-note.md"), guestDraft);
  forkGit("add", "guest-note.md");
  forkGit("stash", "push", "-m", "Draft the guest invitation");
  const guestStashId = forkGit("rev-parse", "stash@{0}");
  assert.equal(forkGit("rev-parse", "stash@{1}"), setupStashId);
  assert.equal(forkGit("rev-parse", "stash@{2}"), existingStashId);
  assert.equal(forkGit("status", "--porcelain"), "");
  const setupPatch = forkGit("stash", "show", "-p", "--include-untracked", "stash@{1}");
  assert.match(setupPatch, /Check the projector/);
  assert.match(setupPatch, /Discuss the demo order/);
  forkGit("stash", "apply", "stash@{1}");
  assert.equal(readFileSync(join(forkPractice, "checklist.md"), "utf8"), setupChecklist);
  assert.equal(readFileSync(join(forkPractice, "draft-agenda.md"), "utf8"), agendaDraft);
  assert.equal(forkGit("ls-files", "draft-agenda.md"), "");
  assert.equal(existsSync(join(forkPractice, "guest-note.md")), false);
  assert.equal(forkGit("rev-parse", "stash@{1}"), setupStashId, "Apply must retain its saved entry");
  forkGit("add", "checklist.md", "draft-agenda.md");
  forkGit("commit", "-m", "Complete the session setup");
  forkGit("stash", "drop", "stash@{1}");
  assert.equal(forkGit("rev-parse", "stash@{0}"), guestStashId);
  assert.equal(forkGit("rev-parse", "stash@{1}"), existingStashId, "Dropping a selected entry renumbers older entries");
  forkGit("stash", "pop", "--index", "stash@{0}");
  assert.equal(forkGit("status", "--porcelain"), "A  guest-note.md");
  assert.equal(readFileSync(join(forkPractice, "guest-note.md"), "utf8"), guestDraft);
  assert.equal(readFileSync(join(forkPractice, "checklist.md"), "utf8"), setupChecklist);
  assert.equal(forkGit("rev-parse", "stash@{0}"), existingStashId, "Successful pop removes only its selected entry");
  forkGit("commit", "-m", "Add the guest invitation");
  assert.equal(forkGit("rev-list", "--count", "squash-practice..HEAD"), "2");
  assert.equal(forkGit("status", "--porcelain"), "");
  forkGit("stash", "push", "--all", "-m", "Ignored scope check");
  assert.equal(existsSync(join(forkPractice, "stash-ignored.tmp")), false);
  forkGit("stash", "pop");
  assert.equal(readFileSync(join(forkPractice, "stash-ignored.tmp"), "utf8"), "Ignored fixture.\n");
  unlinkSync(join(forkPractice, "stash-ignored.tmp"));
  writeFileSync(stashExcludeFile, stashOriginalExcludes);
  forkGit("switch", "main");
  assert.equal(forkGit("rev-parse", "main"), reflogBase);
  assert.equal(forkGit("stash", "list", "--format=%H"), existingStashId);
  // A conflicting pop keeps the entry and creates no merge operation to continue.
  forkGit("switch", "-c", "stash-conflict-check");
  const stashConflictPath = join(forkPractice, "stash-plan.md");
  writeFileSync(stashConflictPath, "Plan: initial.\n");
  forkGit("add", "stash-plan.md");
  forkGit("commit", "-m", "Start a stash conflict fixture");
  writeFileSync(stashConflictPath, "Plan: saved draft.\n");
  forkGit("stash", "push", "-m", "Saved conflicting draft");
  const conflictingStashId = forkGit("rev-parse", "stash@{0}");
  writeFileSync(stashConflictPath, "Plan: committed update.\n");
  forkGit("add", "stash-plan.md");
  forkGit("commit", "-m", "Update the stash conflict fixture");
  assert.throws(() => forkGit("stash", "pop"), error => error.status === 1 && /CONFLICT.*stash-plan\.md/.test(error.stdout));
  assert.equal(forkGit("rev-parse", "stash@{0}"), conflictingStashId);
  assert.equal(forkGit("diff", "--name-only", "--diff-filter=U"), "stash-plan.md");
  assert.throws(() => forkGit("rev-parse", "--verify", "MERGE_HEAD"), error => error.status !== 0);
  writeFileSync(stashConflictPath, "Plan: committed update and saved draft.\n");
  forkGit("add", "stash-plan.md");
  forkGit("commit", "-m", "Resolve the stash conflict fixture");
  forkGit("stash", "drop", "stash@{0}");
  assert.equal(forkGit("stash", "list", "--format=%H"), existingStashId);
  forkGit("switch", "main");
  assert.equal(forkGit("status", "--porcelain"), "");
  assert.equal(forkGit("show", "stash-practice:checklist.md"), setupChecklist.trim());
  assert.equal(forkGit("show", "stash-practice:draft-agenda.md"), agendaDraft.trim());
  assert.equal(forkGit("show", "stash-practice:guest-note.md"), guestDraft.trim());

  // Reverse an earlier edit while retaining a subsequent independent change.
  const revertStart = forkGit("rev-parse", "stash-practice");
  forkGit("switch", "-c", "revert-practice", "stash-practice");
  writeFileSync(join(forkPractice, "checklist.md"), checklistVersions[2]);
  assert.match(forkGit("diff", "--", "checklist.md"), /^-- Check the projector\.$/m);
  forkGit("add", "checklist.md");
  assert.equal(forkGit("diff", "--", "checklist.md"), "");
  assert.match(forkGit("diff", "--cached", "--", "checklist.md"), /^-- Check the projector\.$/m);
  forkGit("commit", "-m", "Remove the projector reminder");
  const removalCommit = forkGit("rev-parse", "HEAD");
  const arrivalNote = guestDraft + "Confirm the guest's arrival time.\n";
  writeFileSync(join(forkPractice, "guest-note.md"), arrivalNote);
  forkGit("add", "guest-note.md");
  forkGit("commit", "-m", "Add the guest arrival reminder");
  const arrivalCommit = forkGit("rev-parse", "HEAD");
  assert.equal(forkGit("log", "--format=%s", "-2"), "Add the guest arrival reminder\nRemove the projector reminder");
  assert.match(forkGit("diff", "HEAD~1"), /^\+Confirm the guest's arrival time\.$/m);
  assert.match(forkGit("diff", `${removalCommit}^`, removalCommit, "--", "checklist.md"), /^-- Check the projector\.$/m);
  // A single commit endpoint includes working changes, unlike two explicit commits.
  writeFileSync(join(forkPractice, "guest-note.md"), arrivalNote + "Temporary unstaged comparison.\n");
  assert.match(forkGit("diff", "HEAD~1"), /Temporary unstaged comparison/);
  assert.doesNotMatch(forkGit("diff", "HEAD~1", "HEAD"), /Temporary unstaged comparison/);
  writeFileSync(join(forkPractice, "guest-note.md"), arrivalNote);
  assert.equal(forkGit("status", "--porcelain"), "");
  forkGit("revert", "--no-edit", removalCommit);
  const reversalCommit = forkGit("rev-parse", "HEAD");
  assert.notEqual(reversalCommit, removalCommit);
  assert.equal(forkGit("rev-parse", "HEAD^"), arrivalCommit);
  assert.equal(forkGit("rev-parse", "HEAD~2"), removalCommit, "The reverted commit remains in ancestry");
  assert.equal(forkGit("log", "--format=%s", "-3"), 'Revert "Remove the projector reminder"\nAdd the guest arrival reminder\nRemove the projector reminder');
  assert.equal(forkGit("rev-list", "--count", "stash-practice..HEAD"), "3");
  assert.equal(readFileSync(join(forkPractice, "checklist.md"), "utf8"), setupChecklist);
  assert.equal(readFileSync(join(forkPractice, "guest-note.md"), "utf8"), arrivalNote);
  assert.match(forkGit("diff", "HEAD~1", "HEAD", "--", "checklist.md"), /^\+- Check the projector\.$/m);
  assert.equal(forkGit("diff", "stash-practice", "HEAD", "--", "checklist.md"), "");
  assert.equal(forkGit("diff", "--name-only", "stash-practice", "HEAD"), "guest-note.md");
  assert.match(forkGit("diff", "stash-practice", "HEAD"), /Confirm the guest's arrival time/);
  assert.equal(forkGit("status", "--porcelain"), "");
  forkGit("switch", "main");
  assert.equal(forkGit("rev-parse", "main"), reflogBase);
  assert.equal(forkGit("rev-parse", "stash-practice"), revertStart);
  assert.equal(forkGit("stash", "list", "--format=%H"), existingStashId);
  // Revert conflicts use their own abort and continue controls.
  forkGit("switch", "-c", "revert-conflict-check");
  const revertConflictPath = join(forkPractice, "revert-setting.md");
  for (const setting of ["first", "second", "third"]) {
    writeFileSync(revertConflictPath, `Mode: ${setting}.\n`);
    forkGit("add", "revert-setting.md");
    forkGit("commit", "-m", `Set the ${setting} practice mode`);
  }
  const revertConflictTip = forkGit("rev-parse", "HEAD");
  const revertConflictTarget = forkGit("rev-parse", "HEAD~1");
  const expectRevertConflict = () => assert.throws(() => forkGit("revert", "--no-edit", revertConflictTarget), error => error.status !== 0 && /CONFLICT.*revert-setting\.md/.test(error.stdout));
  expectRevertConflict();
  assert.equal(forkGit("rev-parse", "REVERT_HEAD"), revertConflictTarget);
  assert.equal(forkGit("rev-parse", "HEAD"), revertConflictTip);
  forkGit("revert", "--abort");
  assert.equal(forkGit("rev-parse", "HEAD"), revertConflictTip);
  assert.equal(readFileSync(revertConflictPath, "utf8"), "Mode: third.\n");
  assert.equal(forkGit("status", "--porcelain"), "");
  expectRevertConflict();
  writeFileSync(revertConflictPath, "Mode: first with a later adjustment.\n");
  forkGit("add", "revert-setting.md");
  forkGit("-c", "core.editor=true", "revert", "--continue");
  assert.equal(forkGit("rev-parse", "HEAD^"), revertConflictTip);
  assert.equal(forkGit("show", "HEAD:revert-setting.md"), "Mode: first with a later adjustment.");
  assert.throws(() => forkGit("rev-parse", "--verify", "REVERT_HEAD"), error => error.status !== 0);
  forkGit("switch", "main");
  assert.equal(forkGit("status", "--porcelain"), "");

  // Select one independent source change without importing its earlier commit.
  const pickBase = forkGit("rev-parse", "main");
  const preservedPracticeTips = Object.fromEntries(["stash-practice", "revert-practice", "squash-practice"].map(branch => [branch, forkGit("rev-parse", branch)]));
  forkGit("switch", "-c", "pick-source");
  const roomPlan = "Arrange the chairs in a circle.\n";
  const contactNote = "Contact the host if you need help.\n";
  const arrivalPlan = "Arrive ten minutes before the session.\n";
  writeFileSync(join(forkPractice, "room-plan.md"), roomPlan);
  forkGit("add", "room-plan.md");
  forkGit("commit", "-m", "Add the room plan");
  const roomCommit = forkGit("rev-parse", "HEAD");
  writeFileSync(join(forkPractice, "contact-note.md"), contactNote);
  forkGit("add", "contact-note.md");
  forkGit("commit", "-m", "Add the host contact note");
  const pickCommit = forkGit("rev-parse", "HEAD");
  assert.match(forkGit("show", pickCommit), /\+Contact the host if you need help\./);
  assert.equal(forkGit("diff", "--name-only", `${pickCommit}^`, pickCommit), "contact-note.md");
  forkGit("switch", "-c", "pick-receiver", "main");
  assert.ok(!existsSync(join(forkPractice, "room-plan.md")));
  assert.ok(!existsSync(join(forkPractice, "contact-note.md")));
  writeFileSync(join(forkPractice, "arrival-plan.md"), arrivalPlan);
  forkGit("add", "arrival-plan.md");
  forkGit("commit", "-m", "Add the arrival plan");
  const receiverParent = forkGit("rev-parse", "HEAD");
  assert.equal(forkGit("branch", "--show-current"), "pick-receiver");
  assert.equal(forkGit("status", "--porcelain"), "");
  forkGit("cherry-pick", pickCommit);
  const pickedCommit = forkGit("rev-parse", "HEAD");
  assert.notEqual(pickedCommit, pickCommit);
  assert.equal(forkGit("rev-parse", "HEAD^"), receiverParent);
  assert.equal(forkGit("log", "--format=%s", "-1"), "Add the host contact note");
  assert.equal(forkGit("diff", "--name-only", "HEAD^", "HEAD"), "contact-note.md");
  assert.equal(readFileSync(join(forkPractice, "contact-note.md"), "utf8"), contactNote);
  assert.equal(readFileSync(join(forkPractice, "arrival-plan.md"), "utf8"), arrivalPlan);
  assert.ok(!existsSync(join(forkPractice, "room-plan.md")));
  assert.equal(forkGit("rev-parse", "pick-source"), pickCommit);
  assert.equal(forkGit("rev-parse", "pick-source^"), roomCommit);
  assert.equal(forkGit("show", "pick-source:room-plan.md"), roomPlan.trim());
  assert.throws(() => forkGit("merge-base", "--is-ancestor", roomCommit, "HEAD"), error => error.status === 1);
  assert.throws(() => forkGit("merge-base", "--is-ancestor", pickCommit, "HEAD"), error => error.status === 1);
  for (const branch of ["pick-source", "pick-receiver"]) assert.equal(forkGit("rev-list", "--count", `main..${branch}`), "2");
  const pickGraph = forkGit("log", "--oneline", "--graph", "pick-source", "pick-receiver");
  assert.equal((pickGraph.match(/Add the host contact note/g) ?? []).length, 2);
  assert.equal(forkGit("status", "--porcelain"), "");
  forkGit("switch", "main");
  assert.equal(forkGit("rev-parse", "main"), pickBase);
  for (const [branch, tip] of Object.entries(preservedPracticeTips)) assert.equal(forkGit("rev-parse", branch), tip);
  assert.equal(forkGit("stash", "list", "--format=%H"), existingStashId);

  // An independent conflict fixture checks the documented abort and continue controls.
  forkGit("switch", "-c", "pick-conflict-check");
  const contactPath = join(forkPractice, "contact-note.md");
  const receiverContact = "Contact the organizer at the desk.\n";
  writeFileSync(contactPath, receiverContact);
  forkGit("add", "contact-note.md");
  forkGit("commit", "-m", "Add the organizer contact note");
  const pickConflictStart = forkGit("rev-parse", "HEAD");
  const expectPickConflict = () => assert.throws(() => forkGit("cherry-pick", pickCommit), error => error.status !== 0 && /CONFLICT.*contact-note\.md/.test(error.stdout));
  expectPickConflict();
  assert.equal(forkGit("rev-parse", "CHERRY_PICK_HEAD"), pickCommit);
  forkGit("cherry-pick", "--abort");
  assert.equal(forkGit("rev-parse", "HEAD"), pickConflictStart);
  assert.equal(readFileSync(contactPath, "utf8"), receiverContact);
  assert.equal(forkGit("status", "--porcelain"), "");
  expectPickConflict();
  writeFileSync(contactPath, receiverContact + contactNote);
  forkGit("add", "contact-note.md");
  forkGit("-c", "core.editor=true", "cherry-pick", "--continue");
  assert.equal(forkGit("rev-parse", "HEAD^"), pickConflictStart);
  assert.equal(readFileSync(contactPath, "utf8"), receiverContact + contactNote);
  assert.throws(() => forkGit("rev-parse", "--verify", "CHERRY_PICK_HEAD"), error => error.status !== 0);
  assert.equal(forkGit("rev-parse", "pick-source"), pickCommit);
  assert.equal(forkGit("rev-parse", "pick-receiver"), pickedCommit);
  forkGit("switch", "main");
  assert.equal(forkGit("rev-parse", "main"), pickBase);
  assert.equal(forkGit("status", "--porcelain"), "");

  // Both bisect workflows must locate the introducing change without altering history.
  const bisectMain = forkGit("rev-parse", "main");
  forkGit("switch", "-c", "bisect-practice", "main");
  const bisectVersions = [
    ["registration.txt", "Registration: open\n", "Open session registration"],
    ["welcome.txt", "Welcome to the session.\n", "Add the welcome greeting"],
    ["registration.txt", "Registration: closed\n", "Update the registration setting"],
    ["closing.txt", "Thank you for joining.\n", "Add the closing message"],
    ["welcome.txt", "Welcome to the session.\nPlease take a seat.\n", "Extend the welcome greeting"],
  ];
  const bisectCommits = [];
  for (const [file, contents, message] of bisectVersions) {
    writeFileSync(join(forkPractice, file), contents);
    forkGit("add", file);
    forkGit("commit", "-m", message);
    bisectCommits.push(forkGit("rev-parse", "HEAD"));
  }
  const [bisectGood, , bisectFirstBad, , bisectBad] = bisectCommits;
  const bisectTree = forkGit("rev-parse", "HEAD^{tree}");
  assert.equal(forkGit("show", `${bisectGood}:registration.txt`), "Registration: open");
  assert.equal(forkGit("show", `${bisectBad}:registration.txt`), "Registration: closed");
  forkGit("bisect", "start");
  forkGit("bisect", "good", bisectGood);
  let bisectOutput = forkGit("bisect", "bad", bisectBad);
  let manualCandidates = 0;
  while (!/is the first '?bad'? commit/.test(bisectOutput)) {
    assert.ok(++manualCandidates <= 4, "The small bisect must converge");
    assert.equal(forkGit("branch", "--show-current"), "", "Candidate inspection uses detached HEAD");
    const setting = forkGit("show", "HEAD:registration.txt");
    assert.ok(["Registration: open", "Registration: closed"].includes(setting));
    bisectOutput = forkGit("bisect", setting === "Registration: open" ? "good" : "bad");
  }
  assert.ok(manualCandidates > 0);
  assert.match(bisectOutput, new RegExp(`${bisectFirstBad} is the first '?bad'? commit`));
  assert.equal(forkGit("rev-parse", "refs/bisect/bad"), bisectFirstBad);
  assert.match(forkGit("show", bisectFirstBad, "--", "registration.txt"), /-Registration: open\n\+Registration: closed/);
  const assertBisectReturn = () => {
    assert.equal(forkGit("branch", "--show-current"), "bisect-practice");
    assert.equal(forkGit("rev-parse", "HEAD"), bisectBad);
    assert.equal(forkGit("rev-parse", "HEAD^{tree}"), bisectTree);
    assert.equal(forkGit("rev-list", "--count", "main..HEAD"), "5");
    assert.equal(forkGit("status", "--porcelain"), "");
    assert.equal(forkGit("for-each-ref", "--format=%(refname)", "refs/bisect/"), "");
  };
  forkGit("bisect", "reset");
  assertBisectReturn();

  // Execute the exact learner-facing checker, stored outside the changing checkout.
  const bisectCheckerParagraph = gitBisectSections.find(section => section.id === "automate-the-check").paragraphs.find(paragraph => typeof paragraph !== "string" && paragraph.code?.includes('require("node:fs")'));
  const bisectChecker = join(practice, "check-registration.cjs");
  writeFileSync(bisectChecker, bisectCheckerParagraph.code);
  const checkerStatus = cwd => {
    try {
      execFileSync(process.execPath, [bisectChecker], { cwd, env: configEnv, stdio: "pipe" });
      return 0;
    } catch (error) {
      if (typeof error.status !== "number") throw error;
      return error.status;
    }
  };
  assert.equal(checkerStatus(forkPractice), 1, "The known bad endpoint must fail the checker");
  const checkerFixture = join(practice, "bisect-checker-fixture");
  mkdirSync(checkerFixture);
  assert.equal(checkerStatus(checkerFixture), 125, "Missing files are untestable");
  writeFileSync(join(checkerFixture, "registration.txt"), "Registration: open\r\n");
  assert.equal(checkerStatus(checkerFixture), 0);
  writeFileSync(join(checkerFixture, "registration.txt"), "Unexpected setting\n");
  assert.equal(checkerStatus(checkerFixture), 128, "Unexpected settings stop the run");
  forkGit("bisect", "start", bisectBad, bisectGood);
  const automatedBisect = forkGit("bisect", "run", "node", "../check-registration.cjs");
  assert.match(automatedBisect, new RegExp(`${bisectFirstBad} is the first '?bad'? commit`));
  assert.equal(forkGit("rev-parse", "refs/bisect/bad"), bisectFirstBad);
  forkGit("bisect", "reset");
  assertBisectReturn();

  // Skipping the introducing commit leaves an ambiguous result rather than a false answer.
  forkGit("bisect", "start", bisectCommits[3], bisectCommits[1]);
  assert.equal(forkGit("rev-parse", "HEAD"), bisectFirstBad);
  assert.throws(() => forkGit("bisect", "skip"), error => error.status !== 0 && /first '?bad'? commit could be any of/.test(error.stdout));
  forkGit("bisect", "reset");
  assertBisectReturn();
  // Leaving an unfinished search also restores the original branch tip.
  forkGit("bisect", "start", bisectBad, bisectGood);
  forkGit("bisect", "reset");
  assertBisectReturn();
  forkGit("switch", "main");
  assert.equal(forkGit("rev-parse", "main"), bisectMain);
  assert.equal(forkGit("rev-parse", "pick-source"), pickCommit);
  assert.equal(forkGit("rev-parse", "pick-receiver"), pickedCommit);
  assert.equal(forkGit("stash", "list", "--format=%H"), existingStashId);
  assert.equal(forkGit("status", "--porcelain"), "");

  // Linked-checkout fixtures stay within the disposable practice repository's parent.
  {
    const worktreeMain = forkGit("rev-parse", "main");
    const reviewWorktree = join(practice, "fork-review");
    const assertTemporaryWorktree = candidate => {
      const withinPractice = relative(realpathSync(practice), realpathSync(candidate));
      assert.ok(withinPractice && !withinPractice.startsWith("..") && !isAbsolute(withinPractice));
    };
    forkGit("switch", "-c", "worktree-draft", "main");
    const sessionDraft = "Draft a plan for the next session.\n";
    writeFileSync(join(forkPractice, "session-draft.txt"), sessionDraft);
    forkGit("add", "session-draft.txt");
    const stagedSessionDraft = forkGit("diff", "--cached");
    assert.equal(forkGit("status", "--short"), "A  session-draft.txt");
    forkGit("worktree", "add", "-b", "worktree-review", "../fork-review", "main");
    assertTemporaryWorktree(reviewWorktree);
    const reviewGit = (...args) => githubGit(reviewWorktree, ...args);
    const listedWorktrees = forkGit("worktree", "list");
    assert.match(listedWorktrees, /fork-practice.*\[worktree-draft\]/);
    assert.match(listedWorktrees, /fork-review.*\[worktree-review\]/);
    assert.match(forkGit("branch", "--no-color"), /^\* worktree-draft$/m);
    assert.match(forkGit("branch", "--no-color"), /^\+ worktree-review$/m);
    assert.equal(reviewGit("branch", "--show-current"), "worktree-review");
    assert.equal(reviewGit("status", "--porcelain"), "");
    assert.ok(!existsSync(join(reviewWorktree, "session-draft.txt")));
    assert.equal(forkGit("diff", "--cached"), stagedSessionDraft);
    assert.equal(reviewGit("diff", "--cached"), "");
    const reviewNote = "Check that the session instructions are clear.\n";
    const reviewNotePath = join(reviewWorktree, "review-note.md");
    writeFileSync(reviewNotePath, reviewNote);
    reviewGit("add", "review-note.md");
    reviewGit("commit", "-m", "Add the session review note");
    const reviewCommit = reviewGit("rev-parse", "HEAD");
    assert.equal(forkGit("branch", "--show-current"), "worktree-draft");
    assert.equal(forkGit("status", "--short"), "A  session-draft.txt");
    assert.equal(forkGit("diff", "--cached"), stagedSessionDraft);
    assert.equal(readFileSync(join(forkPractice, "session-draft.txt"), "utf8"), sessionDraft);
    assert.ok(!existsSync(join(forkPractice, "review-note.md")));
    assert.equal(forkGit("log", "--format=%s", "-1", "worktree-review"), "Add the session review note");
    assert.equal(forkGit("rev-parse", "worktree-review"), reviewCommit);
    forkGit("commit", "-m", "Add the next session draft");
    const draftCommit = forkGit("rev-parse", "HEAD");
    assert.throws(() => forkGit("switch", "worktree-review"), error => error.status !== 0 && /already (?:used(?: by worktree)?|checked out) at/.test(error.stderr));
    assert.equal(forkGit("branch", "--show-current"), "worktree-draft");
    const privateGitDir = reviewGit("rev-parse", "--git-dir");
    const commonGitDir = reviewGit("rev-parse", "--git-common-dir");
    assert.equal(realpathSync(privateGitDir), realpathSync(join(forkPractice, ".git", "worktrees", "fork-review")));
    assert.equal(realpathSync(commonGitDir), realpathSync(join(forkPractice, ".git")));
    assert.match(readFileSync(join(reviewWorktree, ".git"), "utf8"), /^gitdir: .*\/worktrees\/fork-review\s*$/);
    assert.equal(reviewGit("status", "--short", "--untracked-files=all", "--ignored"), "");

    // Ordinary removal must protect both untracked files and tracked edits.
    const pendingReviewPath = join(reviewWorktree, "pending-note.md");
    writeFileSync(pendingReviewPath, "Preserve this unfinished note.\n");
    assert.throws(() => forkGit("worktree", "remove", "../fork-review"), error => error.status !== 0 && /modified or untracked files/.test(error.stderr));
    assert.equal(readFileSync(pendingReviewPath, "utf8"), "Preserve this unfinished note.\n");
    unlinkSync(pendingReviewPath);
    writeFileSync(reviewNotePath, reviewNote + "Unfinished review detail.\n");
    assert.throws(() => forkGit("worktree", "remove", "../fork-review"), error => error.status !== 0 && /modified or untracked files/.test(error.stderr));
    writeFileSync(reviewNotePath, reviewNote);
    assert.equal(reviewGit("status", "--short", "--untracked-files=all", "--ignored"), "");
    assertTemporaryWorktree(reviewWorktree);
    forkGit("worktree", "remove", "../fork-review");
    assert.ok(!existsSync(reviewWorktree));
    assert.ok(!existsSync(privateGitDir));
    assert.doesNotMatch(forkGit("worktree", "list"), /fork-review/);
    assert.doesNotMatch(forkGit("branch", "--no-color"), /^\+ worktree-review$/m);
    assert.equal(forkGit("show", "worktree-review:review-note.md"), reviewNote.trim());
    assert.equal(forkGit("rev-parse", "worktree-review"), reviewCommit);
    assert.equal(forkGit("rev-parse", "worktree-draft"), draftCommit);
    for (const branch of ["worktree-draft", "worktree-review"]) assert.equal(forkGit("rev-list", "--count", `main..${branch}`), "1");
    forkGit("switch", "main");
    assert.equal(forkGit("rev-parse", "main"), worktreeMain);
    assert.equal(forkGit("rev-parse", "bisect-practice"), bisectBad);
    assert.equal(forkGit("status", "--porcelain"), "");

    // Simulate a missing disposable folder to verify preview and stale-record cleanup.
    const missingWorktree = join(practice, "worktree-prune-check");
    forkGit("worktree", "add", "--detach", missingWorktree, "main");
    assertTemporaryWorktree(missingWorktree);
    rmSync(realpathSync(missingWorktree), { recursive: true, force: true });
    assert.match(forkGit("worktree", "list"), /worktree-prune-check/);
    const prunePreview = spawnSync("git", ["worktree", "prune", "--dry-run", "--verbose"], { cwd: forkPractice, env: configEnv, encoding: "utf8" });
    assert.equal(prunePreview.status, 0);
    assert.match(prunePreview.stdout + prunePreview.stderr, /worktree-prune-check/);
    assert.match(forkGit("worktree", "list"), /worktree-prune-check/, "A dry run retains the stale record");
    forkGit("worktree", "prune");
    assert.doesNotMatch(forkGit("worktree", "list"), /worktree-prune-check/);
    assert.equal((forkGit("worktree", "list", "--porcelain").match(/^worktree /gm) ?? []).length, 1);
    assert.equal(forkGit("rev-parse", "main"), worktreeMain);
    assert.equal(forkGit("stash", "list", "--format=%H"), existingStashId);
  }

  // A release tag keeps its target while the development branch advances.
  {
    const tagMain = forkGit("rev-parse", "main");
    const priorBranchTips = Object.fromEntries(["worktree-draft", "worktree-review", "bisect-practice"].map(branch => [branch, forkGit("rev-parse", branch)]));
    forkGit("switch", "-c", "tag-practice", "main");
    const releaseFile = join(forkPractice, "release-note.md");
    const releaseText = "Session guide version 1.0.0.\n";
    const laterReleaseText = releaseText + "Draft the next session update.\n";
    writeFileSync(releaseFile, releaseText);
    forkGit("add", "release-note.md");
    forkGit("commit", "-m", "Prepare the first session guide");
    const releaseCommit = forkGit("rev-parse", "HEAD");
    assert.equal(forkGit("tag", "--list", "course-v1.0.0"), "");
    forkGit("tag", "-a", "course-v1.0.0", "-m", "Session guide version 1.0.0");
    assert.equal(forkGit("tag", "--list", "course-v*"), "course-v1.0.0");
    assert.equal(forkGit("rev-parse", "HEAD"), releaseCommit, "Tag creation does not create a branch commit");
    assert.equal(forkGit("rev-list", "--count", "main..HEAD"), "1");
    assert.equal(forkGit("cat-file", "-t", "course-v1.0.0"), "tag");
    const tagObject = forkGit("rev-parse", "course-v1.0.0");
    assert.notEqual(tagObject, releaseCommit, "The annotated tag has its own object");
    assert.equal(forkGit("rev-parse", "course-v1.0.0^{commit}"), releaseCommit);
    const tagDetails = forkGit("cat-file", "-p", "course-v1.0.0");
    assert.match(tagDetails, /^tag course-v1\.0\.0$/m);
    assert.match(tagDetails, /^tagger .+ <.+> \d+ [+-]\d{4}$/m);
    assert.ok(tagDetails.endsWith("Session guide version 1.0.0"));
    const shownTag = forkGit("show", "--no-patch", "course-v1.0.0");
    assert.match(shownTag, /Session guide version 1\.0\.0/);
    assert.match(shownTag, /Prepare the first session guide/);
    // Creation is local; this origin is the isolated bare practice remote.
    assert.equal(forkGit("ls-remote", "--tags", "origin", "refs/tags/course-v1.0.0"), "");
    writeFileSync(releaseFile, laterReleaseText);
    forkGit("add", "release-note.md");
    // A lightweight label created with staged edits still names the recorded commit.
    forkGit("tag", "course-uncommitted-check");
    assert.equal(forkGit("cat-file", "-t", "course-uncommitted-check"), "commit");
    assert.equal(forkGit("rev-parse", "course-uncommitted-check"), releaseCommit);
    assert.equal(forkGit("show", "course-uncommitted-check:release-note.md"), releaseText.trim());
    assert.match(forkGit("diff", "--cached"), /\+Draft the next session update\./);
    forkGit("tag", "-d", "course-uncommitted-check");
    forkGit("commit", "-m", "Draft the next session update");
    const draftReleaseCommit = forkGit("rev-parse", "HEAD");
    assert.notEqual(draftReleaseCommit, releaseCommit);
    assert.equal(forkGit("rev-parse", "course-v1.0.0"), tagObject);
    assert.equal(forkGit("rev-parse", "course-v1.0.0^{commit}"), releaseCommit);
    assert.equal(forkGit("rev-parse", "tag-practice^"), releaseCommit);
    const decoratedReleases = forkGit("log", "--oneline", "--decorate", "-2");
    assert.match(decoratedReleases, /HEAD -> tag-practice.*Draft the next session update/);
    assert.match(decoratedReleases, /tag: course-v1\.0\.0.*Prepare the first session guide/);
    assert.equal(forkGit("show", "course-v1.0.0:release-note.md"), releaseText.trim());
    assert.equal(readFileSync(releaseFile, "utf8"), laterReleaseText);
    assert.equal(forkGit("status", "--porcelain"), "");
    forkGit("switch", "--detach", "course-v1.0.0");
    assert.equal(forkGit("branch", "--show-current"), "");
    assert.equal(forkGit("rev-parse", "HEAD"), releaseCommit);
    assert.equal(readFileSync(releaseFile, "utf8"), releaseText);
    forkGit("switch", "tag-practice");
    assert.equal(forkGit("rev-parse", "HEAD"), draftReleaseCommit);
    assert.equal(readFileSync(releaseFile, "utf8"), laterReleaseText);
    forkGit("switch", "main");
    assert.equal(forkGit("rev-parse", "main"), tagMain);
    assert.equal(forkGit("rev-list", "--count", "main..tag-practice"), "2");
    assert.equal(forkGit("rev-parse", "course-v1.0.0^{commit}"), releaseCommit);
    assert.equal(forkGit("status", "--porcelain"), "");
    for (const [branch, tip] of Object.entries(priorBranchTips)) assert.equal(forkGit("rev-parse", branch), tip);
    assert.equal(forkGit("stash", "list", "--format=%H"), existingStashId);
  }

  // Confirm both supported format names and full identifier lengths independently.
  for (const format of ["sha1", "sha256"]) {
    const formatPath = join(practice, `format-${format}`);
    mkdirSync(formatPath);
    execFileSync("git", ["init", `--object-format=${format}`], { cwd: formatPath, encoding: "utf8" });
    assert.equal(execFileSync("git", ["rev-parse", "--show-object-format"], { cwd: formatPath, encoding: "utf8" }).trim(), format);
    const objectId = execFileSync("git", ["hash-object", "--stdin"], { cwd: formatPath, encoding: "utf8", input: "sample\n" }).trim();
    assert.match(objectId, /^[0-9a-f]+$/);
    assert.equal(objectId.length, format === "sha1" ? 40 : 64);
  }
} finally {
  const target = realpathSync(practice);
  const withinTemp = relative(tempRoot, target);
  assert.ok(!withinTemp.startsWith("..") && !isAbsolute(withinTemp) && withinTemp.startsWith("git-course-check-"));
  rmSync(target, { recursive: true, force: true });
}

const primaryLessons = gitCourseGroups.flatMap(group => group.lessons);
const allCoursePaths = primaryLessons.map(lesson => lesson.href);
assert.equal(new Set(allCoursePaths).size, allCoursePaths.length, "Each lesson appears once in the course");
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
assert.deepEqual(allCoursePaths, lessonContent.map(lesson => `/articles/${lesson.slug}`), "Every lesson has offline coverage in course order");

if (process.argv.includes("--offline") || !process.argv[2]) {
  console.log("Offline Git course checks passed: lesson structure, quizzes, flashcards, course order, and Git practice commands.");
  process.exit(0);
}

const base = process.argv[2];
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
for (const path of allCoursePaths) assert.ok(course.includes(`href="${path}"`), `Published lesson is listed: ${path}`);
for (let index = 0; index < primaryLessons.length; index++) {
  const lesson = primaryLessons[index];
  const html = await page(lesson.href);
  const navigation = html.match(/<nav class="series-navigation" aria-label="Git course navigation">([\s\S]*?)<\/nav>/)?.[1];
  assert.ok(navigation, `${lesson.href} has course navigation`);
  if (index > 0) assert.ok(navigation.includes(`href="${primaryLessons[index - 1].href}"`), `${lesson.href} previous lesson`);
  if (index < primaryLessons.length - 1) assert.ok(navigation.includes(`href="${primaryLessons[index + 1].href}"`), `${lesson.href} next lesson`);
  else assert.doesNotMatch(navigation, /<a[^>]*series-next/, "Unpublished lessons must not have active next links");
  if (lesson.href === "/articles/git-tag") assert.doesNotMatch(navigation, /In preparation|series-next/, "The final source topic has no upcoming-lesson placeholder");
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
