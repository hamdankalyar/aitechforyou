import type { ArticleSection } from "@/lib/articles";

export const gitLogSections: ArticleSection[] = [
  {
    id: "read-history",
    heading: "Read the commits you already made",
    paragraphs: [
      "**git log** lists recorded commits.",
      { text: "**Practice** continues in the repository from the previous lesson.", block: { type: "link", text: "Return to the first-commit walkthrough if needed", href: "/articles/from-edited-file-to-first-commit#record-the-next-change" } },
      { text: "**Your terminal** should be inside that repository when you run this command.", code: "git log" },
      "**The latest commit** appears first in our two-commit example.",
      "**The q key** closes the scrolling viewer if one opens.",
      "**An empty repository** has no commit history to display.",
    ],
  },
  {
    id: "read-an-entry",
    heading: "Read one log entry",
    paragraphs: [
      { text: "**Example output** shows one entry from the reading-list history.", code: "commit 8f4a2d1e6b7c9a0f1234567890abcdef123456789\nAuthor: Maya Chen <maya@example.com>\nDate:   Thu Dec 10 14:30:00 2026 +0500\n\n    Add The Hobbit" },
      "**commit** is followed by the commit identifier.",
      "**Author** shows the recorded author name and email.",
      "**Date** shows the author date and time in the default format.",
      "**The message** describes the recorded change.",
      "**Your output** will contain your own identity, dates, and identifiers.",
    ],
  },
  {
    id: "commit-hashes",
    heading: "Recognize a commit by its hash",
    paragraphs: [
      "**A commit hash** identifies a specific commit.",
      "**A short hash** is an abbreviated prefix of the full identifier.",
      "**Seven characters** are common in examples.",
      "**A usable prefix** must identify the commit unambiguously in your repository.",
      "**Git** may display more characters when needed.",
      "**Copy your own identifier** when following an example that refers to a commit.",
    ],
  },
  {
    id: "oneline",
    heading: "Scan history with --oneline",
    paragraphs: [
      { text: "**The --oneline option** gives each commit a compact entry.", code: "git log --oneline" },
      { text: "**Example output** shows the two commits from the previous lesson.", code: "8f4a2d1 Add The Hobbit\nc31ab56 Start the reading list" },
      "**Each entry** contains a short hash and the message subject.",
      "**The subject** is the first line of the commit message.",
      "**Author and date** are omitted from this compact view.",
      "**Formatting options** change the display without changing history.",
    ],
  },
  {
    id: "decorate",
    heading: "Recognize the labels beside a commit",
    paragraphs: [
      { text: "**The --decorate option** displays reference names beside commits.", code: "git log --oneline --decorate" },
      { text: "**Example output** shows main pointing to the latest commit.", code: "8f4a2d1 (HEAD -> main) Add The Hobbit\nc31ab56 Start the reading list" },
      "**HEAD -> main** means main is the checked-out branch in this example.",
      "**main** points to the commit on that line.",
      "**These labels** may already appear in your normal terminal output.",
      "**Branching** will explain these pointers in more detail later.",
    ],
  },
  {
    id: "try-the-log",
    heading: "Try reading your own history",
    paragraphs: [
      { text: "**One recent entry** lets you inspect its author, date, and message.", code: "git log -1" },
      { text: "**Two compact entries** let you compare your latest commit messages.", code: "git log --oneline -2" },
      "**Find** the Add The Hobbit entry from the previous exercise.",
      "**Compare** its short hash with the start of its full identifier.",
      { text: "**Show labels** to locate your checked-out branch.", code: "git log --oneline --decorate -2" },
      "**These commands** only read history.",
      "**Saving or staging** does not add a log entry.",
      "**The default history** follows commits reachable from HEAD.",
      "**Other branches** may contain commits absent from this view.",
    ],
  },
  {
    id: "flashcards",
    heading: "Recall the key ideas",
    paragraphs: ["**Flashcards** check how you read the log output."],
    blocks: [{ type: "flashcards", title: "Git log", cards: [
      { question: "Which command displays commit history?", answer: "git log" },
      { question: "What does --oneline show for each commit?", answer: "A short hash and the commit message subject." },
      { question: "Are seven hash characters always enough?", answer: "No, the prefix must identify the commit unambiguously." },
      { question: "What does --decorate add to the output?", answer: "Reference labels such as branch names." },
      { question: "Does staging a file add an entry to git log?", answer: "No, staging does not create a commit." },
    ] }],
  },
  {
    id: "quick-check",
    heading: "Short test",
    paragraphs: [
      "**Three questions** check your understanding of commit history.",
      "**Missed questions** can be retried after your score.",
    ],
    blocks: [{ type: "quiz-mode", title: "Git log", questions: [
      { question: "You want a compact list of commit identifiers and messages; which command fits?", answers: [
        { text: "git log --oneline", correct: true, explanation: "Each commit gets a short hash and its message subject." },
        { text: "git status", correct: false, explanation: "Status reports current changes rather than a list of commits." },
        { text: "git add reading-list.md", correct: false, explanation: "Add prepares file contents for a future commit." },
      ] },
      { question: "You save and stage a new edit, but git log is unchanged; why?", answers: [
        { text: "The log only updates after uploading to GitHub.", correct: false, explanation: "Local commits appear without an upload." },
        { text: "The edit has not been committed yet.", correct: true, explanation: "Saving and staging do not create history entries." },
        { text: "The log deleted the staged edit.", correct: false, explanation: "Log reads history without changing your files or index." },
      ] },
      { question: "Two commits share the same seven-character prefix; how should you identify one?", answers: [
        { text: "Use that prefix anyway.", correct: false, explanation: "An ambiguous prefix cannot identify one commit reliably." },
        { text: "Use only the author name.", correct: false, explanation: "One author can create many commits." },
        { text: "Use a longer unique prefix or the full hash.", correct: true, explanation: "The identifier must distinguish the intended commit." },
      ] },
    ] }],
  },
  {
    id: "remember",
    heading: "Remember",
    paragraphs: [
      "**Full log entries** help you inspect who recorded a change and when.",
      "**The compact view** helps you scan commit messages.",
      "**A hash** lets you refer to a particular commit.",
    ],
  },
];
