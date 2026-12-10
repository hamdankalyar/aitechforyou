import type { ArticleSection } from "@/lib/articles";

export const gitStatusSections: ArticleSection[] = [
  {
    id: "check-status", heading: "Check the current state",
    paragraphs: [
      "**Continue in git-practice** with the notes.txt file from the previous lesson.",
      { text: "**The Repository exercise** provides the starting files if you need them.", block: { type: "link", text: "Return to the Repository exercise", href: "/articles/git-repository#create-repository" } },
      { text: "**git status** reports the current branch and pending file changes.", code: "git status" },
      "**Running status** does not stage changes.",
      "**Recording a version** requires a separate action.",
    ],
  },
  {
    id: "read-first-report", heading: "Read your first report",
    paragraphs: [
      { text: "**This excerpt** shows the important lines for our practice file.", code: "On branch main\n\nNo commits yet\n\nUntracked files:\n  notes.txt" },
      "**On branch main** identifies the current line of work by its name.",
      "**Your branch name** may differ because Git uses your configured default.",
      "**No commits yet** means no project version has been recorded.",
      "**Untracked** means Git has not started tracking the file.",
      "**notes.txt** appears under the heading that describes its state.",
      "**Git's extra hints** suggest commands for later steps.",
    ],
  },
  {
    id: "read-change-headings", heading: "Recognize the change headings",
    paragraphs: [
      "**A commit** is a recorded project version.",
      "**Staged changes** are selected for the next commit.",
      { text: "**Changes to be committed** lists those staged changes.", code: "Changes to be committed:\n  new file:   notes.txt" },
      "**Tracked files** are known to Git through staging or an existing commit.",
      "**Unstaged changes** differ from the prepared version of a tracked file.",
      { text: "**Changes not staged for commit** lists those unprepared changes.", code: "Changes not staged for commit:\n  modified:   notes.txt" },
      "**These excerpts** illustrate states you will produce in later lessons.",
      "**A filename** can appear under both change headings when it has staged and unstaged edits.",
    ],
  },
  {
    id: "committed-and-clean", heading: "What about committed files?",
    paragraphs: [
      "**Committed content** has been saved in repository history.",
      "**Unchanged committed files** are omitted from the list of pending changes.",
      "**A later edit** can make a previously committed file appear again.",
      { text: "**This clean-state message** appears when Git has no pending changes to report.", code: "nothing to commit, working tree clean" },
      "**Clean** does not mean the project folder is empty.",
      "**Ignore rules** can exclude files from the report.",
      "**git status** is a change report rather than a complete file listing.",
    ],
  },
  {
    id: "try-it-yourself", heading: "Try it yourself",
    paragraphs: [
      "**Find notes.txt** under Untracked files in your report.",
      { text: "**Append this line** to notes.txt in your editor.", code: "I can read Git status." },
      "**Save your edit** before checking again.",
      { text: "**Run status again** to inspect the file's state.", code: "git status" },
      "**notes.txt remains untracked** because editing a new file does not start tracking it.",
      { text: "**The short format** gives a compact version of the report.", code: "git status --short" },
      { text: "**The expected line** uses two question marks for an untracked file.", code: "?? notes.txt" },
      "**Keep the file untracked** for the next lesson on staging.",
    ],
  },
  {
    id: "flashcards", heading: "Flashcards",
    paragraphs: ["**Recall the meaning** of each status message."],
    blocks: [{ type: "flashcards", title: "Status", cards: [
      { question: "What does Untracked files mean?", answer: "Git has not started tracking those files." },
      { question: "Which heading lists staged changes?", answer: "Changes to be committed." },
      { question: "Which heading lists unprepared changes to tracked files?", answer: "Changes not staged for commit." },
      { question: "Does a clean working tree mean the folder has no files?", answer: "No, unchanged committed files can still be present." },
      { question: "What does ?? notes.txt mean in short output?", answer: "notes.txt is untracked." },
    ] }],
  },
  {
    id: "quick-check", heading: "Short test",
    paragraphs: ["**Read each situation** before choosing its meaning."],
    blocks: [{ type: "quiz-mode", title: "Status", questions: [
      { question: "You run git status twice without doing anything else; what does it do?", answers: [
        { text: "It stages the listed files on the second run.", correct: false, explanation: "Repeating status does not select changes for a commit." },
        { text: "It reports the state without recording a version.", correct: true, explanation: "Status inspects pending changes; recording a version is a separate action." },
        { text: "It commits every file that appears.", correct: false, explanation: "A file appearing in the report does not cause it to be committed." },
      ] },
      { question: "notes.txt appears under Changes to be committed; what does this tell you?", answers: [
        { text: "Its changes are staged for the next commit.", correct: true, explanation: "That heading lists the prepared changes." },
        { text: "Its changes are already recorded in history.", correct: false, explanation: "Staged changes are prepared for a future commit." },
        { text: "Git has not started tracking the file.", correct: false, explanation: "A newly staged file is tracked; untracked files have a different heading." },
      ] },
      { question: "A tracked file appears under Changes not staged for commit; what does that mean?", answers: [
        { text: "The file has disappeared from the project.", correct: false, explanation: "The heading describes unprepared changes, not necessarily a missing file." },
        { text: "Every edit is ready for the next commit.", correct: false, explanation: "This heading specifically identifies changes that are not staged." },
        { text: "It has changes that differ from its prepared version.", correct: true, explanation: "Those differences are unstaged changes." },
      ] },
      { question: "You edit the untracked notes.txt again and save it; what should short status show?", answers: [
        { text: "The file disappears because it has been saved.", correct: false, explanation: "Saving does not remove an untracked file from the report." },
        { text: "?? notes.txt", correct: true, explanation: "Editing an untracked file leaves it untracked until you start tracking it." },
        { text: "The file is automatically staged.", correct: false, explanation: "Editing a file does not select it for the next commit." },
      ] },
      { question: "A committed file still exists, but status says working tree clean; why is it not listed?", answers: [
        { text: "It has no pending changes to report.", correct: true, explanation: "Status omits unchanged committed files from the change list." },
        { text: "Clean means Git deleted every file.", correct: false, explanation: "Clean describes the reported changes, not whether files exist." },
        { text: "Git has forgotten all previous commits.", correct: false, explanation: "A clean state does not remove recorded history." },
      ] },
    ] }],
  },
  {
    id: "remember", heading: "Remember",
    paragraphs: [
      "**Status headings** distinguish untracked, staged, and unstaged changes.",
      "**Unchanged committed files** do not need an entry in the report.",
      "**Checking status** does not prepare or record your changes.",
    ],
  },
];
