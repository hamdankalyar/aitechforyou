import type { ArticleSection } from "@/lib/articles";

export const gitCommitSections: ArticleSection[] = [
  {
    id: "before-your-first-commit", heading: "Set the commit identity",
    paragraphs: [
      "**Continue in git-practice** with notes.txt already staged.",
      { text: "**The Staging exercise** provides the prepared file for this lesson.", block: { type: "link", text: "Return to the Staging exercise", href: "/articles/git-staging#try-it-yourself" } },
      "**Commit identity** names the person credited for the work.",
      "**Replace the placeholders** below with the name and email you want recorded.",
      { text: "**Set your name** for this repository.", code: 'git config user.name "Your Name"' },
      { text: "**Set your email** for this repository.", code: 'git config user.email "you@example.com"' },
      "**These settings** apply only to the current repository.",
      "**This identity** is attribution rather than an account login.",
      "**Author identity unknown** means Git needs usable identity settings before it can commit.",
    ],
  },
  {
    id: "record-first-commit", heading: "Record your first commit",
    paragraphs: [
      { text: "**Confirm your prepared file** before recording it.", code: "git status" },
      { text: "**Create the commit** with a message describing the change.", code: 'git commit -m "Add Git practice notes"' },
      "**-m** supplies the commit message directly in the command.",
      "**The quotes** keep the message together as one argument.",
      "**The resulting snapshot** represents the project's prepared file contents at this point.",
      "**Commit information** also records the message and identity.",
      { text: "**This example summary** shows a successful first commit.", code: "[main (root-commit) a1b2c3d] Add Git practice notes\n 1 file changed, 3 insertions(+)\n create mode 100644 notes.txt" },
      "**root-commit** marks the first commit in this history.",
      "**a1b2c3d** is an example of a shortened commit identifier.",
      "**Your identifier and branch name** may differ from this example.",
      { text: "**Check the result** after the command succeeds.", code: "git status" },
      "**The practice repository** should now report a clean working tree.",
      "**Nothing to commit** means an ordinary commit has no new staged changes to record.",
    ],
  },
  {
    id: "write-a-useful-message", heading: "Write a useful message",
    paragraphs: [
      "**A useful message** tells a later reader what changed.",
      { text: "**A vague message** gives little information about the work.", code: "update" },
      { text: "**A specific message** names the change.", code: "Add Git practice notes" },
      "**A short action phrase** works well for a small change.",
      "**The message** describes the change without becoming part of notes.txt.",
    ],
  },
  {
    id: "amend-latest-message", heading: "Change the latest commit message",
    paragraphs: [
      "**Use your unshared practice commit** for this exercise.",
      { text: "**Check for staged changes** before making a message-only correction.", code: "git status" },
      "**A message-only correction** requires no new staged changes with the command below.",
      { text: "**--amend** replaces the latest commit with a corrected version.", code: 'git commit --amend -m "Record initial Git practice notes"' },
      "**The new message** replaces the old message in the latest history entry.",
      "**Changing the message** produces a different commit identifier.",
      "**The file contents** stay the same in this message-only exercise.",
      "**Newly staged changes** would also be included by this command.",
      "**Older history entries** cannot be targeted directly with --amend.",
      "**Shared commits** should not be amended without coordinating with the people using that history.",
    ],
  },
  {
    id: "try-it-yourself", heading: "Try it yourself: record another change",
    paragraphs: [
      "**Continue after the amendment** with your existing notes.txt.",
      { text: "**Append this fourth line** in your editor.", code: "I can record a commit." },
      "**Save your edit** before preparing it.",
      { text: "**Prepare this change** using the command you already learned.", code: "git add notes.txt" },
      { text: "**Create another commit** for the new work.", code: 'git commit -m "Add a note about committing"' },
      "**This ordinary commit** adds a new entry after the amended first commit.",
      "**The earlier snapshot** keeps its original three lines.",
      "**The new snapshot** contains all four lines.",
      { text: "**Check completion** with the familiar report.", code: "git status" },
      "**The working tree** should be clean after this exercise.",
      "**Keep both commits** for the next lesson on reading history.",
    ],
  },
  {
    id: "flashcards", heading: "Flashcards",
    paragraphs: ["**Recall each command's purpose** before turning over the card."],
    blocks: [{ type: "flashcards", title: "Commit", cards: [
      { question: "What does -m do in git commit?", answer: "It supplies the commit message directly." },
      { question: "What does root-commit mean in the result?", answer: "This is the first commit in that history." },
      { question: "What should a useful commit message describe?", answer: "The change being recorded." },
      { question: "Which commit does --amend replace?", answer: "The latest commit on the current line of work." },
      { question: "What happens to newly staged changes during git commit --amend -m?", answer: "They are included in the replacement commit." },
    ] }],
  },
  {
    id: "quick-check", heading: "Short test",
    paragraphs: ["**Choose the result** that matches each commit action."],
    blocks: [{ type: "quiz-mode", title: "Commit", questions: [
      { question: "Git reports Author identity unknown; what should you configure?", answers: [
        { text: "A name and email for commit attribution.", correct: true, explanation: "Git needs an identity to record with the commit." },
        { text: "A password inside the commit message.", correct: false, explanation: "Commit messages are not a place for account credentials." },
        { text: "A different project filename.", correct: false, explanation: "Renaming a file does not provide commit identity." },
      ] },
      { question: 'What does -m "Add Git practice notes" provide?', answers: [
        { text: "A new name for notes.txt.", correct: false, explanation: "The -m option does not rename project files." },
        { text: "The message attached to the commit.", correct: true, explanation: "The quoted text becomes the commit message." },
        { text: "The file content to write into notes.txt.", correct: false, explanation: "Commit messages are stored separately from your project files." },
      ] },
      { question: "You correct the latest message with --amend and have no new staged changes; what happens?", answers: [
        { text: "The old identifier stays attached to the new message.", correct: false, explanation: "Changing the message changes the commit identifier." },
        { text: "Every older message changes too.", correct: false, explanation: "Amend targets the latest commit rather than all history entries." },
        { text: "A replacement commit has the new message and the same file contents.", correct: true, explanation: "A message-only amendment preserves the snapshot while replacing the latest entry." },
      ] },
      { question: "You have newly staged changes and run git commit --amend -m with a new message; what is included?", answers: [
        { text: "The new message and the newly staged changes.", correct: true, explanation: "This form of amendment also uses the prepared file contents." },
        { text: "Only the message, because -m ignores staged changes.", correct: false, explanation: "The -m option supplies a message without excluding staged content." },
        { text: "Every unstaged edit in the folder.", correct: false, explanation: "This command does not automatically prepare unstaged edits." },
      ] },
      { question: "There are several commits; can --amend directly select the first one?", answers: [
        { text: "Yes, by putting the first message after -m.", correct: false, explanation: "The message text does not select a history entry." },
        { text: "No, it replaces the latest commit.", correct: true, explanation: "Changing an older entry requires a different history-editing workflow." },
        { text: "Yes, it always targets the root commit.", correct: false, explanation: "A root commit is targeted only when it is also the latest commit." },
      ] },
      { question: "You make an ordinary second commit after adding a fourth line; what happens to the first snapshot?", answers: [
        { text: "Its contents gain the fourth line too.", correct: false, explanation: "A later ordinary commit does not rewrite an earlier snapshot." },
        { text: "It disappears when the second commit succeeds.", correct: false, explanation: "The new commit extends the existing history." },
        { text: "It keeps its three lines while the new snapshot has four.", correct: true, explanation: "Each recorded snapshot preserves its own project contents." },
      ] },
    ] }],
  },
  {
    id: "remember", heading: "Remember",
    paragraphs: [
      "**git commit -m** records your prepared work with a message.",
      "**An ordinary commit** extends the project history.",
      "**--amend** replaces the latest commit.",
    ],
  },
];
