import type { ArticleSection } from "@/lib/articles";

export const gitRepositorySections: ArticleSection[] = [
  {
    id: "what-is-a-repository", heading: "What is a repository?",
    paragraphs: [
      "**Git** is a tool for recording versions of a project.",
      "**A repository** stores the information Git needs to manage that project's history.",
      "**Repo** is a short name for repository.",
      "**A local repository** lives on your computer.",
      "**GitHub** is a separate service for hosting repositories online.",
      "**Local work** can happen without a GitHub account or an internet connection.",
    ],
  },
  {
    id: "before-you-start", heading: "Open a terminal",
    paragraphs: [
      "**A terminal** lets you give your computer instructions by typing commands.",
      "**Windows users** can use PowerShell or Git Bash.",
      "**macOS and Linux users** can use Terminal.",
      "**Each command** runs when you press Enter.",
      { text: "**Check Git** by asking for its installed version.", code: "git --version" },
      "**A version number** confirms that Git is available.",
      { text: "**An unrecognized git command** means you need to install Git or reopen your terminal after installation.", block: { type: "link", text: "Get Git for your operating system", href: "https://git-scm.com/install/" } },
    ],
  },
  {
    id: "create-repository", heading: "Create a repository",
    paragraphs: [
      "**Choose a location** outside your existing project folders.",
      { text: "**mkdir** creates a folder for this exercise.", code: "mkdir git-practice" },
      "**An existing git-practice folder** needs a different name for this fresh exercise.",
      { text: "**cd** moves the terminal into that folder.", code: "cd git-practice" },
      { text: "**git init** initializes a repository in the terminal's current folder.", code: "git init" },
      { text: "**The success message** ends with the location of your new .git directory.", code: "Initialized empty Git repository in .../git-practice/.git/" },
      "**Your actual path** depends on where you created the folder.",
      "**Empty** means this repository has no recorded versions yet.",
      "**Initialization** does not upload the project anywhere.",
    ],
  },
  {
    id: "inside-the-folder", heading: "Your files and the .git directory",
    paragraphs: [
      "**The working tree** is the set of project files you edit.",
      "**Working directory** is another name for the working tree.",
      "**The .git directory** holds this repository's history and settings.",
      "**Hidden-file settings** may hide .git in your file browser.",
      "**Git commands** manage the contents of .git.",
      "**Deleting .git** removes this repository's local history and settings.",
    ],
  },
  {
    id: "try-it-yourself", heading: "Try it yourself",
    paragraphs: [
      "**Open git-practice** in your editor.",
      "**Create notes.txt** directly inside that folder.",
      { text: "**Write one line** in the file.", code: "My first Git note" },
      "**Save the file** using your editor.",
      { text: "**Your folder** now contains the project file alongside Git's directory.", code: "git-practice/\n  .git/\n  notes.txt" },
      "**Project files** belong outside .git.",
      "**Saving a file** does not record a version in Git's history.",
      "**Keep this folder** for the next lesson on checking file status.",
    ],
  },
  {
    id: "flashcards", heading: "Flashcards",
    paragraphs: ["**Recall each answer** before turning over the card."],
    blocks: [{ type: "flashcards", title: "Repository", cards: [
      { question: "What is a repo?", answer: "A repository: the information Git uses to manage a project's history." },
      { question: "Which folder does git init initialize?", answer: "The terminal's current folder." },
      { question: "Where do you edit your project files?", answer: "In the working tree, outside the .git directory." },
      { question: "What does .git hold in this practice repository?", answer: "Git's local history and repository settings." },
    ] }],
  },
  {
    id: "quick-check", heading: "Short test",
    paragraphs: ["**Choose an answer** for each situation."],
    blocks: [{ type: "quiz-mode", title: "Repository", questions: [
      { question: "Your terminal is in a parent folder; where should you run git init for git-practice?", answers: [
        { text: "Inside git-practice after running cd git-practice.", correct: true, explanation: "git init uses the terminal's current folder." },
        { text: "In any folder because Git finds the project automatically.", correct: false, explanation: "Git does not choose your intended project folder automatically." },
        { text: "Inside notes.txt.", correct: false, explanation: "notes.txt is a file; commands run from a terminal folder." },
      ] },
      { question: "Git reports an initialized empty repository; what has happened?", answers: [
        { text: "The first project version has been recorded.", correct: false, explanation: "Initialization prepares the repository; recording a version is a later action." },
        { text: "The folder is ready for Git to manage its history.", correct: true, explanation: "The new .git directory holds the repository information." },
        { text: "The project has been uploaded to GitHub.", correct: false, explanation: "git init works locally without uploading anything." },
      ] },
      { question: "Where should you save notes.txt in this exercise?", answers: [
        { text: "Inside .git so Git can find it.", correct: false, explanation: "Git manages .git itself; your project files belong outside it." },
        { text: "Only on GitHub.", correct: false, explanation: "This exercise uses a project on your own computer." },
        { text: "Inside git-practice, next to .git.", correct: true, explanation: "notes.txt belongs in the project's working tree." },
      ] },
      { question: "Git is installed, but you are offline; can you initialize a local repository?", answers: [
        { text: "Yes, initialization happens on your computer.", correct: true, explanation: "A local repository does not require an internet connection." },
        { text: "No, GitHub must create it first.", correct: false, explanation: "GitHub is a separate hosting service, not a requirement for local Git work." },
        { text: "Only if you already uploaded the project.", correct: false, explanation: "You can start a local repository before sharing any files." },
      ] },
    ] }],
  },
  {
    id: "remember", heading: "Remember",
    paragraphs: [
      "**git init** prepares a repository in the current folder.",
      "**Your project files** stay in the working tree.",
      "**The .git directory** belongs to Git.",
    ],
  },
];
