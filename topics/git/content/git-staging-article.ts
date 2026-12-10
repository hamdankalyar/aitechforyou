import type { ArticleSection } from "@/lib/articles";

export const gitStagingSections: ArticleSection[] = [
  {
    id: "prepare-file-contents", heading: "Prepare the file contents",
    paragraphs: [
      "**The staging area** holds the file contents prepared for your next commit.",
      "**The index** is another name for the staging area.",
      "**git add** updates this prepared content from the files you select.",
      "**Your original files** stay in their existing folders.",
      "**The prepared content** stays available until you update it.",
    ],
  },
  {
    id: "stage-one-file", heading: "Stage one file",
    paragraphs: [
      "**Continue in git-practice** with the untracked notes.txt from Status.",
      { text: "**The Status practice** is the starting point for this exercise.", block: { type: "link", text: "Return to the Status practice", href: "/articles/git-status#try-it-yourself" } },
      { text: "**Select notes.txt** by naming it after git add.", code: "git add notes.txt" },
      "**This command** captures the file's saved contents at that moment.",
      "**A newly added file** starts being tracked.",
      "**No output** is normal when the command succeeds.",
      { text: "**Check your selection** using the command from Status.", code: "git status" },
      { text: "**The relevant excerpt** now includes your file here.", code: "Changes to be committed:\n  new file:   notes.txt" },
      "**An unmatched filename** produces an error instead of selecting the intended file.",
      "**Check the spelling** if Git reports that the path did not match any files.",
    ],
  },
  {
    id: "select-several-files", heading: "Select several files",
    paragraphs: [
      "**These examples** assume app.js and README.md already exist in your current folder.",
      { text: "**One named path** selects only that file's changes.", code: "git add app.js" },
      { text: "**Several named paths** select those files in one command.", code: "git add app.js README.md" },
      "**Unrelated unstaged changes** remain outside your selection.",
      "**Previously staged content** stays staged when you add another file.",
      "**Your practice** can continue with notes.txt alone.",
    ],
  },
  {
    id: "stage-a-folder", heading: "Select changes across a folder",
    paragraphs: [
      { text: "**A dot** selects changes under the current folder.", code: "git add ." },
      "**Subfolders** are included in that selection.",
      "**The repository root** is the top folder of your project.",
      "**Running from the root** covers the whole project.",
      "**New files** are included unless ignore rules exclude them.",
      "**Modified tracked files** have their current saved contents staged.",
      "**Deleted tracked files** have their removal staged.",
      "**A nested folder** limits the command to that folder and its descendants.",
      "**Review git status first** to decide whether every listed change belongs in your selection.",
    ],
  },
  {
    id: "try-it-yourself", heading: "Try it yourself: edit after staging",
    paragraphs: [
      "**Start this exercise** after staging notes.txt in the earlier step.",
      { text: "**Append this new line** to notes.txt in your editor.", code: "I choose what to stage." },
      "**Save the edit** without running git add again yet.",
      { text: "**Inspect the result** before updating your selection.", code: "git status" },
      { text: "**These excerpts** show the same file in two places.", code: "Changes to be committed:\n  new file:   notes.txt\n\nChanges not staged for commit:\n  modified:   notes.txt" },
      "**The staged copy** still contains the earlier two lines.",
      "**The new third line** exists only in your working file at this point.",
      { text: "**Update the staged copy** to include that third line.", code: "git add notes.txt" },
      { text: "**Check again** after updating it.", code: "git status" },
      "**Only the staged entry** remains for notes.txt.",
      "**An ordinary commit** will record the prepared content, excluding any edits left unstaged.",
      "**Keep notes.txt staged** for the next lesson on creating a commit.",
    ],
  },
  {
    id: "flashcards", heading: "Flashcards",
    paragraphs: ["**Recall the selection rules** before revealing each answer."],
    blocks: [{ type: "flashcards", title: "Staging", cards: [
      { question: "What is another name for the staging area?", answer: "The index." },
      { question: "Which contents does git add notes.txt select?", answer: "The saved contents of notes.txt when the command runs." },
      { question: "How do you select app.js and README.md together?", answer: "Name both paths in one command.", code: "git add app.js README.md" },
      { question: "Which area does git add . cover?", answer: "The current folder and its subfolders." },
      { question: "How do you include an edit made after staging a file?", answer: "Save the edit, then run git add for that file again." },
    ] }],
  },
  {
    id: "quick-check", heading: "Short test",
    paragraphs: ["**Choose the command or result** that matches each situation."],
    blocks: [{ type: "quiz-mode", title: "Staging", questions: [
      { question: "Three files have unstaged edits; how do you select only app.js?", answers: [
        { text: "git add .", correct: false, explanation: "The dot can select the other files under the current folder too." },
        { text: "git add app.js", correct: true, explanation: "Naming one file limits this update to that file." },
        { text: "git status app.js", correct: false, explanation: "Status reports changes without staging them." },
      ] },
      { question: "How can you stage app.js and README.md together?", answers: [
        { text: "git add app.js README.md", correct: true, explanation: "git add accepts multiple paths separated by spaces." },
        { text: "git add app.js,README.md", correct: false, explanation: "A comma does not separate file paths for this command." },
        { text: "git add app.js then README.md", correct: false, explanation: "Git would treat then as another path to add." },
      ] },
      { question: "You stage notes.txt, then save another edit without staging again; which content is prepared?", answers: [
        { text: "The newest edit is included automatically.", correct: false, explanation: "The staged copy does not follow later edits automatically." },
        { text: "The file is removed from the staging area.", correct: false, explanation: "The earlier staged contents remain available." },
        { text: "The contents from the last git add.", correct: true, explanation: "Run git add again when you want the later edit included." },
      ] },
      { question: "Your terminal is inside the src subfolder; what does git add . cover?", answers: [
        { text: "Every folder in the repository.", correct: false, explanation: "The dot refers to the current folder, not automatically the repository root." },
        { text: "src and its subfolders.", correct: true, explanation: "The selection follows the current directory and its descendants." },
        { text: "Only files directly inside src.", correct: false, explanation: "The command also includes changes in subfolders." },
      ] },
      { question: "A tracked file was deleted; can git add . stage its removal when run from the project root?", answers: [
        { text: "Yes, tracked deletions are included.", correct: true, explanation: "Directory selection includes removals as well as additions and modifications." },
        { text: "No, add only accepts new files.", correct: false, explanation: "git add also updates existing tracked paths." },
        { text: "No, the command always restores deleted files.", correct: false, explanation: "Staging a removal does not restore the working file." },
      ] },
      { question: "app.js is already staged; what happens when you run git add README.md?", answers: [
        { text: "app.js becomes unstaged.", correct: false, explanation: "Adding a different file does not clear earlier selections." },
        { text: "Both files are immediately committed.", correct: false, explanation: "git add prepares contents without creating a commit." },
        { text: "README.md is added to the existing selection.", correct: true, explanation: "Previously staged content remains staged." },
      ] },
    ] }],
  },
  {
    id: "remember", heading: "Remember",
    paragraphs: [
      "**Named paths** let you choose which files to stage.",
      "**git add .** selects changes beneath your current folder.",
      "**Later edits** need another git add to enter the prepared content.",
    ],
  },
];
