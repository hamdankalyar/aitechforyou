import type { ArticleSection } from "@/lib/articles";

export const gitTreesAndBlobsSections: ArticleSection[] = [
  {
    id: "contents-and-names",
    heading: "Separate contents from names",
    paragraphs: [
      "**A blob** stores a file's contents as bytes.",
      "**A filename** is not stored inside the blob.",
      "**A tree** records the entries in one directory.",
      "**Each entry** connects a name to another object's identifier.",
      "**An entry's mode** records its kind and executable status where applicable.",
      { text: "**The inspection commands** come from the previous lesson.", block: { type: "link", text: "Review cat-file if needed", href: "/articles/git-cat-file" } },
    ],
  },
  {
    id: "snapshot-structure",
    heading: "Follow the snapshot structure",
    paragraphs: [
      "**The root tree** is the top-level directory recorded by a commit.",
      "**A snapshot** is the recorded project state described by that tree and its reachable objects.",
      { text: "**Your practice file** is reached through this chain.", code: "Commit\n  |\n  v\nRoot tree\n  | notes.txt\n  v\nBlob containing the recorded text" },
      "**The tree entry** supplies the name notes.txt.",
      "**The blob** supplies the recorded text for that entry.",
    ],
  },
  {
    id: "follow-the-tree",
    heading: "Find the file entry",
    paragraphs: [
      "**Practice** continues inside your existing git-practice folder.",
      { text: "**Start at the current commit** to find its tree identifier.", code: "git cat-file -p HEAD" },
      "**Copy the identifier** after tree on the first line.",
      "**TREE_HASH** below must be replaced with that copied identifier.",
      { text: "**Read that tree** to see its directory entries.", code: 'git cat-file -p "TREE_HASH"' },
      { text: "**The row shape** should look like this example with your actual blob identifier.", code: "100644 blob BLOB_HASH    notes.txt" },
      "**100644** marks a regular non-executable file.",
      "**blob** identifies the referenced object's type.",
      "**BLOB_HASH** stands for the identifier shown in your output.",
      "**notes.txt** is this entry's name within the tree.",
    ],
  },
  {
    id: "read-the-blob",
    heading: "Read the recorded file",
    paragraphs: [
      "**Copy the blob identifier** from the notes.txt row.",
      "**BLOB_HASH** below must be replaced with that copied identifier.",
      { text: "**Read the blob** to see the recorded file contents.", code: 'git cat-file -p "BLOB_HASH"' },
      { text: "**Expected output** contains the four lines recorded during the Commit lesson.", code: "My first Git note\nI can read Git status.\nI choose what to stage.\nI can record a commit." },
      "**Uncommitted edits** to your working file do not change this stored version.",
      { text: "**HEAD:notes.txt** selects the same recorded file directly by its path.", code: 'git cat-file -p "HEAD:notes.txt"' },
      "**The path after the colon** starts at the repository root in this example.",
    ],
  },
  {
    id: "nested-folders",
    heading: "Represent nested folders with trees",
    paragraphs: [
      "**A subdirectory entry** points to another tree.",
      "**That subtree** lists the entries inside the subdirectory.",
      { text: "**This separate illustration** shows a project with a src folder.", code: "Root tree\n  |-- notes.txt --> blob\n  `-- src -------> subtree\n                    `-- app.js --> blob" },
      "**The root tree** stores the name src.",
      "**The subtree** stores the name app.js.",
      "**The full path** comes from following both entries.",
      "**040000 tree** identifies a directory entry in cat-file's tree listing.",
      "**This illustration** does not require adding files to your practice repository.",
    ],
  },
  {
    id: "try-it-yourself",
    heading: "Try it yourself",
    paragraphs: [
      { text: "**Inspect the earlier file's type** using its recorded path.", code: 'git cat-file -t "HEAD~1:notes.txt"' },
      "**The result** should be blob.",
      { text: "**Read the earlier contents** with the same object selection.", code: 'git cat-file -p "HEAD~1:notes.txt"' },
      "**The earlier version** should contain only the first three practice lines.",
      { text: "**Compare the current version** using its recorded path.", code: 'git cat-file -p "HEAD:notes.txt"' },
      "**The fourth line** belongs to the current version.",
      "**These commands** read stored versions without replacing your working file.",
    ],
  },
  {
    id: "flashcards",
    heading: "Flashcards",
    paragraphs: ["**Flashcards** check the roles of trees and blobs."],
    blocks: [{ type: "flashcards", title: "Trees and Blobs", cards: [
      { question: "What does a blob hold?", answer: "The file's contents, without its filename or path." },
      { question: "Where is a file's name recorded?", answer: "In a tree entry that points to the file's blob." },
      { question: "What does the root tree describe?", answer: "The top-level directory of the recorded project." },
      { question: "How does a tree represent a subdirectory?", answer: "Its entry points to another tree containing that directory's entries." },
      { question: "What does HEAD:notes.txt select?", answer: "The notes.txt object recorded in the current commit." },
    ] }],
  },
  {
    id: "quick-check",
    heading: "Short test",
    paragraphs: [
      "**Choose an answer** for each tree-and-blob question.",
      "**Missed questions** can be retried after your score.",
    ],
    blocks: [{ type: "quiz-mode", title: "Trees and Blobs", questions: [
      { question: "Which object holds the recorded text inside notes.txt?", answers: [
        { text: "The blob referenced by the notes.txt entry.", correct: true, explanation: "The blob contains the file's bytes." },
        { text: "The root tree's filename field.", correct: false, explanation: "That field records the name rather than the file contents." },
        { text: "The commit message.", correct: false, explanation: "The message describes the change rather than holding the file contents." },
      ] },
      { question: "Where does Git record the name notes.txt?", answers: [
        { text: "Inside the blob before the file text.", correct: false, explanation: "A blob does not contain its filename." },
        { text: "In the tree entry referencing its blob.", correct: true, explanation: "The entry associates the name with an object identifier." },
        { text: "Only in the current working folder.", correct: false, explanation: "The recorded tree preserves the name independently of the working folder." },
      ] },
      { question: "A root tree contains a src entry of type tree; what does it point to?", answers: [
        { text: "A blob containing all source files joined together.", correct: false, explanation: "A directory is represented by entries in a subtree." },
        { text: "The preceding commit.", correct: false, explanation: "This directory entry points to a tree rather than a history link." },
        { text: "A subtree listing the entries inside src.", correct: true, explanation: "Nested directories are represented by connected trees." },
      ] },
      { question: "What does 100644 mean in the illustrated notes.txt entry?", answers: [
        { text: "The file contains 100644 bytes.", correct: false, explanation: "This field is a mode rather than a content size." },
        { text: "The entry represents a regular non-executable file.", correct: true, explanation: "The mode records the kind of entry." },
        { text: "The entry represents a subdirectory.", correct: false, explanation: "A directory appears with mode 040000 in the tree listing." },
      ] },
      { question: "What describes the snapshot recorded by a commit?", answers: [
        { text: "Its root tree and the objects reachable through its entries.", correct: true, explanation: "These objects describe the recorded directory structure and file contents." },
        { text: "Whatever files happen to be in the working folder now.", correct: false, explanation: "Later working edits are separate from the recorded state." },
        { text: "A single blob containing every project filename and file.", correct: false, explanation: "Trees connect names to separate objects." },
      ] },
      { question: "You edit notes.txt without committing; what does git cat-file -p HEAD:notes.txt display?", answers: [
        { text: "The latest uncommitted text from your editor.", correct: false, explanation: "This object selection reads the recorded commit rather than the working file." },
        { text: "A tree listing for the project root.", correct: false, explanation: "The path selects the notes.txt blob." },
        { text: "The notes.txt contents recorded in the current commit.", correct: true, explanation: "Uncommitted edits do not replace that stored version." },
      ] },
    ] }],
  },
  {
    id: "remember",
    heading: "Remember",
    paragraphs: [
      "**Blobs** hold file contents.",
      "**Trees** connect names and modes to object identifiers.",
      "**Subtrees** represent nested directories.",
      "**Recorded paths** let you inspect a file from a selected commit.",
    ],
  },
];
