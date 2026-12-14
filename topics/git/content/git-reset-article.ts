import type { ArticleSection } from "@/lib/articles";

export const gitResetSections: ArticleSection[] = [
  {
    id: "choose-what-changes", heading: "Choose what reset should change",
    paragraphs: [
      "**A commit-level reset** moves the current branch to a selected commit while you are on that branch.",
      "**The mode** controls what also happens to staged contents and working files.",
      "**The target** can be a commit identifier or a revision such as HEAD~1.",
      "**Other branch references** remain where they were.",
      "**Resetting shared history** can disrupt collaborators who depend on the current commits.",
      "**This exercise** uses a separate local practice branch.",
    ],
    blocks: [{ type: "table", caption: "Commit-level reset modes", columns: ["Mode", "Current branch", "Staging area", "Working files"], rows: [
      ["--soft", "Moves to target", "Unchanged", "Unchanged"],
      ["--mixed (default)", "Moves to target", "Matches target", "Unchanged"],
      ["--hard", "Moves to target", "Matches target", "Tracked files match target"],
    ] }],
  },
  {
    id: "prepare-practice", heading: "Keep the original work on its branch",
    paragraphs: [
      "**Practice** continues from rebase-work after the Rebase lesson.",
      { text: "**Check for unfinished work** before switching or resetting.", code: "git status" },
      "**Continue only with a clean working tree** for this exercise.",
      { text: "**Select the completed work** and create a separate practice branch.", code: "git switch rebase-work\ngit switch -c reset-practice" },
      { text: "**Inspect the two latest commits** before choosing the target.", code: "git log --oneline -2" },
      "**The latest commit** is Refine the local note.",
      "**Its parent** is Draft a local note.",
      "**rebase-note.txt** currently contains the two lines from the previous lesson.",
      "**rebase-work** keeps the original tip available throughout this exercise.",
      "**A branch reference** preserves committed work rather than unsaved or uncommitted edits.",
    ],
  },
  {
    id: "soft-reset", heading: "Move the branch and keep the prepared contents",
    paragraphs: [
      { text: "**Move reset-practice back one commit** using soft reset.", code: "git reset --soft HEAD~1" },
      "**The branch tip** now identifies Draft a local note.",
      "**The staging area** still contains the two-line version.",
      "**The working file** also retains both lines.",
      { text: "**Inspect the result** with the familiar status report.", code: "git status" },
      "**Changes to be committed** should list rebase-note.txt.",
      "**The refinement** is now a staged difference relative to the earlier commit.",
      "**Existing unstaged edits** would remain unstaged under a soft reset.",
      "**Soft reset** does not automatically stage every working change.",
    ],
  },
  {
    id: "mixed-reset", heading: "Unstage the difference without changing the file",
    paragraphs: [
      { text: "**Reset the staging area** to the current commit.", code: "git reset" },
      "**The omitted mode** defaults to --mixed.",
      "**The omitted target** defaults to HEAD.",
      "**The branch tip** therefore stays at Draft a local note in this step.",
      "**The staging area** now matches its one-line version.",
      "**The working file** still contains both lines.",
      { text: "**Inspect the changed category** in status.", code: "git status" },
      "**Changes not staged for commit** should now list rebase-note.txt.",
      "**A mixed reset to another commit** would also move the current branch to that target.",
    ],
  },
  {
    id: "try-it-yourself", heading: "Try it yourself",
    paragraphs: [
      "**Predict** which version remains after a hard reset to the current commit.",
      "**This next command** discards the unstaged refinement from your practice working file.",
      "**Uncommitted changes** discarded by hard reset may not be recoverable through Git.",
      "**The committed two-line version** remains available through rebase-work in this exercise.",
      { text: "**Match the practice files to HEAD** after confirming these conditions.", code: "git reset --hard HEAD" },
      { text: "**Open rebase-note.txt** to see the remaining line.", code: "Draft a local change." },
      { text: "**Check the result** after the reset.", code: "git status" },
      "**The working tree** should be clean.",
      "**Untracked files** generally remain when they do not obstruct tracked paths.",
      "**Untracked paths blocking tracked files** may be overwritten or removed by hard reset.",
      "**Hard reset** is not a command for deleting every untracked file.",
    ],
  },
  {
    id: "return-to-original", heading: "Return to the preserved work",
    paragraphs: [
      { text: "**Switch back to the original branch** after the practice reset.", code: "git switch rebase-work" },
      "**Both lines** should reappear in rebase-note.txt.",
      "**reset-practice** still points to the earlier draft commit.",
      "**The refinement commit** was not erased from the repository by moving that practice branch.",
      "**Commits without a retaining reference** can eventually be removed by maintenance.",
      "**Keeping a known reference** is more dependable than assuming discarded history will remain forever.",
      "**No new commit** was created by any reset in this exercise.",
    ],
  },
  {
    id: "flashcards", heading: "Flashcards",
    paragraphs: ["**Flashcards** check the effect of each reset mode."],
    blocks: [{ type: "flashcards", title: "Reset", cards: [
      { question: "What does --soft leave unchanged?", answer: "The staging area and working files." },
      { question: "Which reset mode is the default?", answer: "--mixed." },
      { question: "What does mixed reset change besides the branch tip?", answer: "It sets the staging area to the target while leaving working files unchanged." },
      { question: "What does --hard do to tracked working files?", answer: "Makes them match the target, discarding conflicting working changes." },
      { question: "What target does git reset use when none is supplied?", answer: "HEAD, so the branch tip does not move in that case." },
      { question: "Does resetting one branch move every other branch?", answer: "No, other branch references remain unchanged." },
    ] }],
  },
  {
    id: "quick-check", heading: "Short test",
    paragraphs: ["**Choose an answer** for each reset scenario.", "**Missed questions** can be retried after your score."],
    blocks: [{ type: "quiz-mode", title: "Reset", questions: [
      { question: "Starting clean, you soft-reset the refinement commit to its parent; where is the second line?", answers: [
        { text: "In the staging area and working file.", correct: true, explanation: "Soft reset preserves both while moving the practice branch." },
        { text: "Deleted from the working file.", correct: false, explanation: "Soft reset does not edit working files." },
        { text: "Only on the remote server.", correct: false, explanation: "This is a local operation with the contents still present." },
      ] },
      { question: "What does plain git reset do immediately after that soft reset?", answers: [
        { text: "Moves the branch back another commit.", correct: false, explanation: "The default target is the current HEAD." },
        { text: "Unstages the refinement while keeping it in the working file.", correct: true, explanation: "The default mixed mode matches the index to HEAD." },
        { text: "Creates a replacement commit.", correct: false, explanation: "Reset does not create a commit." },
      ] },
      { question: "Which mode can discard uncommitted changes from tracked working files?", answers: [
        { text: "--soft", correct: false, explanation: "Soft reset leaves working files untouched." },
        { text: "--mixed", correct: false, explanation: "Mixed reset changes the index but leaves working files untouched." },
        { text: "--hard", correct: true, explanation: "Hard reset updates tracked working files to the target." },
      ] },
      { question: "Why can switching to rebase-work restore both lines after the exercise?", answers: [
        { text: "That branch still references the committed two-line version.", correct: true, explanation: "Only reset-practice was moved backward." },
        { text: "Hard reset always saves every uncommitted edit.", correct: false, explanation: "Uncommitted edits may be lost; this version was already committed." },
        { text: "Switching downloads the old file.", correct: false, explanation: "The preserved commit is available locally." },
      ] },
      { question: "Does --soft automatically stage previously unstaged edits?", answers: [
        { text: "Yes, every working edit becomes staged.", correct: false, explanation: "Soft reset does not update the index." },
        { text: "No, it leaves both index and working contents as they were.", correct: true, explanation: "The staged differences change only relative to the newly selected commit." },
        { text: "No, it deletes those edits instead.", correct: false, explanation: "Working files remain unchanged." },
      ] },
      { question: "What should you expect for an unrelated untracked file after hard reset?", answers: [
        { text: "It must always be deleted.", correct: false, explanation: "Hard reset is not a general untracked-file cleanup command." },
        { text: "It becomes staged automatically.", correct: false, explanation: "The index is set to the target rather than adding unrelated files." },
        { text: "It generally remains unless it obstructs restoring a tracked path.", correct: true, explanation: "Untracked obstructions can be removed, so they are not universally protected." },
      ] },
      { question: "Does moving reset-practice backward immediately erase the refinement commit everywhere?", answers: [
        { text: "No, rebase-work still references it.", correct: true, explanation: "Moving one reference does not move other branches or immediately erase commit objects." },
        { text: "Yes, every branch loses that commit.", correct: false, explanation: "Other branch references are unchanged." },
        { text: "Yes, Git replaces its contents with an empty file.", correct: false, explanation: "Reset changes the selected state rather than rewriting that stored commit." },
      ] },
    ] }],
  },
  {
    id: "remember", heading: "Remember",
    paragraphs: [
      "**Soft reset** preserves the index and working files.",
      "**Mixed reset** updates the index while keeping working files.",
      "**Hard reset** also updates tracked working files.",
      "**A retained branch** keeps the committed version reachable.",
    ],
  },
];
