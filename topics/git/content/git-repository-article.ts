import type { ArticleSection } from "@/lib/articles";

export const gitRepositorySections: ArticleSection[] = [
  {
    id: "repository",
    heading: "What is a repository?",
    paragraphs: [
      "**Git** records chosen versions of a project.",
      "**A repository** stores the project's recorded history.",
      "**A repo** is the short name for a repository.",
      "**An ordinary folder** does not track its own history.",
      "**Initializing Git** adds the information needed to track that folder.",
      "**Local history** can be created without GitHub or an internet connection.",
    ],
  },
  {
    id: "three-places",
    heading: "Three places to keep separate",
    paragraphs: [
      "**The working tree** contains the files you edit.",
      "**The staging area** holds the snapshot prepared for the next commit.",
      "**The index** is another name for the staging area.",
      "**A commit** records a project snapshot in history.",
      "**A snapshot** represents the tracked files at a chosen moment.",
      "**Saving** updates a working file on disk.",
      "**Saving alone** does not stage or commit that file.",
    ],
    blocks: [{
      type: "table",
      caption: "Where your work lives",
      columns: ["Place", "Contains", "Changed by"],
      rows: [
        ["Working tree", "Files you are editing", "Your editor"],
        ["Staging area", "The prepared snapshot", "git add"],
        ["Repository history", "Recorded snapshots", "git commit"],
      ],
    }],
  },
  {
    id: "create-repository",
    heading: "Create a practice repository",
    paragraphs: [
      { text: "**Version check** confirms Git is available in your terminal.", code: "git --version" },
      "**A missing command** means Git must be installed before continuing.",
      { text: "**Installation help** is available in the existing setup lesson.", block: { type: "link", text: "Open the Git installation lesson", href: "/learn/git/install" } },
      "**Practice location** should be a folder outside your existing projects.",
      { text: "**mkdir** creates a new folder for this exercise.", code: "mkdir git-practice" },
      "**An existing git-practice folder** should be left intact.",
      "**A different folder name** can be used for a fresh exercise.",
      { text: "**cd** moves your terminal into the new folder.", code: "cd git-practice" },
      { text: "**git init** initializes this folder with a branch named main.", code: "git init -b main" },
      "**main** is the initial branch name chosen for this exercise.",
      "**An empty repository** has no commits yet.",
    ],
  },
  {
    id: "git-directory",
    heading: "What did git init create?",
    paragraphs: [
      "**The .git directory** contains this repository's metadata.",
      "**Metadata** is information Git uses to manage the repository.",
      "**Recorded history** is stored inside .git for this ordinary repository.",
      "**Repository settings** are also stored there.",
      "**Hidden-file settings** may hide .git in your file browser.",
      { text: "**Folder example** shows the project after creating a notes file.", code: "git-practice/\n  .git/\n  notes.txt" },
      "**Your editor** changes notes.txt in the working tree.",
      "**Git commands** manage the contents of .git.",
      "**Deleting .git** removes this folder's local repository history.",
    ],
  },
  {
    id: "read-status",
    heading: "Check the repository's state",
    paragraphs: [
      { text: "**git status** reports the current branch and pending changes.", code: "git status" },
      "**On branch main** identifies the current branch.",
      "**No commits yet** means no snapshot has been recorded.",
      "**Practice** creates notes.txt in your editor.",
      "**File content** can be one line containing My first Git note.",
      "**Save** writes the new file to disk.",
      { text: "**Check again** shows the new file as untracked.", code: "git status --short" },
      { text: "**Expected output** identifies the untracked file.", code: "?? notes.txt" },
      "**Untracked** means the file is outside Git's index.",
      "**Modified** means a tracked file differs from its staged version.",
      "**Staged** means a change is prepared for the next commit.",
      "**A clean working tree** has no reported pending changes.",
    ],
  },
  {
    id: "flashcards",
    heading: "Recall the key ideas",
    paragraphs: ["**Flashcards** let you recall each answer before revealing it."],
    blocks: [{
      type: "flashcards", title: "Repository",
      cards: [
        { question: "Where do you edit project files?", answer: "In the working tree." },
        { question: "What is the staging area also called?", answer: "The index." },
        { question: "Does saving notes.txt create a commit?", answer: "No, committing is a separate action." },
        { question: "What does ?? notes.txt mean?", answer: "The file is untracked." },
        { question: "Does a local repository require GitHub?", answer: "No, Git can record history locally." },
      ],
    }],
  },
  {
    id: "quick-check",
    heading: "Short test",
    paragraphs: [
      "**Three questions** check your understanding of a repository.",
      "**Missed questions** can be retried after your score.",
    ],
    blocks: [{
      type: "quiz-mode", title: "Repository",
      questions: [
        {
          question: "You save a new notes.txt file without staging it; what is its state?",
          answers: [
            { text: "Committed", explanation: "Saving does not create a commit.", correct: false },
            { text: "Untracked", explanation: "The new file has not entered the index.", correct: true },
            { text: "Ignored automatically", explanation: "New files are not automatically ignored.", correct: false },
          ],
        },
        {
          question: "Which place holds the snapshot prepared for the next commit?",
          answers: [
            { text: "The staging area", explanation: "The index holds the prepared snapshot.", correct: true },
            { text: "Only the editor's unsaved buffer", explanation: "Unsaved editor changes are outside Git's index.", correct: false },
            { text: "GitHub", explanation: "The staging area belongs to your local repository.", correct: false },
          ],
        },
        {
          question: "Which command checks the current branch and pending changes?",
          answers: [
            { text: "git --version", explanation: "This reports the installed Git version.", correct: false },
            { text: "git init", explanation: "Init initializes repository metadata.", correct: false },
            { text: "git status", explanation: "Status reports the branch and pending changes.", correct: true },
          ],
        },
      ],
    }],
  },
  {
    id: "remember",
    heading: "Remember",
    paragraphs: [
      "**A repository** stores recorded project history.",
      "**The working tree** is where you edit files.",
      "**The index** prepares the next snapshot.",
      "**git status** shows the current state.",
    ],
  },
];
