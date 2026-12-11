import type { ArticleSection } from "@/lib/articles";

export const gitCatFileSections: ArticleSection[] = [
  {
    id: "read-an-object",
    heading: "Ask Git about an object",
    paragraphs: [
      "**git cat-file** inspects a stored object through Git.",
      "**The object argument** accepts an identifier or a name such as HEAD.",
      "**A filesystem path** such as .git/objects/5b/... is not an object identifier.",
      "**Each option** selects the information to display.",
      { text: "**Storage locations** are covered in the preceding lesson.", block: { type: "link", text: "Review Git Plumbing if needed", href: "/articles/git-plumbing" } },
    ],
  },
  {
    id: "object-type",
    heading: "Show the type with -t",
    paragraphs: [
      { text: "**The -t option** asks for the selected object's type.", code: "git cat-file -t HEAD" },
      { text: "**Expected output** for your current commit is one type name.", code: "commit" },
      "**Other object types** include tree, blob, and tag.",
      "**A full object hash** can replace HEAD in this command.",
    ],
  },
  {
    id: "object-contents",
    heading: "Print the contents with -p",
    paragraphs: [
      { text: "**The -p option** displays the object's contents according to its type.", code: "git cat-file -p HEAD" },
      "**Selecting a commit** displays its stored record rather than the text inside notes.txt.",
      { text: "**The message excerpt** should match the latest commit from your practice.", code: "Add a note about committing" },
      { text: "**Commit fields** were explained in Different Hashes.", block: { type: "link", text: "Review commit fields if needed", href: "/articles/git-different-hashes#commit-inputs" } },
      "**The next lesson** follows the tree and blob objects that hold the recorded files.",
    ],
  },
  {
    id: "object-size",
    heading: "Check the size with -s",
    paragraphs: [
      { text: "**The -s option** prints the object's content size in bytes.", code: "git cat-file -s HEAD" },
      "**The number** measures uncompressed content without the object header.",
      "**Disk space** can differ from this content size.",
      "**Your result** depends on the contents of your selected object.",
      "**These options** run separately rather than together as -pts.",
    ],
  },
  {
    id: "try-it-yourself",
    heading: "Try it yourself",
    paragraphs: [
      "**Practice** continues in your git-practice folder with its two recorded commits.",
      { text: "**Check the earlier commit's type** with this command.", code: "git cat-file -t HEAD~1" },
      "**The type result** should be commit.",
      { text: "**Inspect the earlier record** with the contents option.", code: "git cat-file -p HEAD~1" },
      { text: "**Find this message** in the output.", code: "Record initial Git practice notes" },
      { text: "**Read its size** with a separate command.", code: "git cat-file -s HEAD~1" },
      "**The size result** should be a positive number of bytes.",
      "**These commands** leave your files and recorded history unchanged.",
    ],
  },
  {
    id: "flashcards",
    heading: "Flashcards",
    paragraphs: ["**Flashcards** help you choose the right inspection option."],
    blocks: [{ type: "flashcards", title: "cat-file", cards: [
      { question: "Which option reports an object's type?", answer: "Use git cat-file -t followed by the object name or hash." },
      { question: "Which option displays an object's contents?", answer: "Use git cat-file -p followed by the object name or hash." },
      { question: "What does git cat-file -s measure?", answer: "The uncompressed object content size in bytes, excluding its object header." },
      { question: "Can HEAD replace a full hash in cat-file commands?", answer: "Yes, Git resolves HEAD to the current commit in this practice repository." },
    ] }],
  },
  {
    id: "quick-check",
    heading: "Short test",
    paragraphs: [
      "**Choose an answer** for each inspection task.",
      "**Missed questions** can be retried after your score.",
    ],
    blocks: [{ type: "quiz-mode", title: "cat-file", questions: [
      { question: "Which command reports the current object's type?", answers: [
        { text: "git cat-file -p HEAD", correct: false, explanation: "The -p option prints contents." },
        { text: "git cat-file -t HEAD", correct: true, explanation: "The -t option returns the type name." },
        { text: "git cat-file -s HEAD", correct: false, explanation: "The -s option returns a byte count." },
      ] },
      { question: "You want to read the earlier commit's message; which command fits?", answers: [
        { text: "git cat-file -p HEAD~1", correct: true, explanation: "The earlier commit's contents include its message." },
        { text: "git cat-file -t HEAD~1", correct: false, explanation: "This returns commit without displaying the message." },
        { text: "git cat-file -s HEAD~1", correct: false, explanation: "This measures contents without printing them." },
      ] },
      { question: "What does the number from git cat-file -s HEAD represent?", answers: [
        { text: "The size of the entire .git folder.", correct: false, explanation: "The command measures only the selected object's contents." },
        { text: "The selected object's compressed file size on disk.", correct: false, explanation: "The reported size is for uncompressed content." },
        { text: "The selected object's content size in bytes.", correct: true, explanation: "This byte count excludes the object header." },
      ] },
      { question: "Which argument can select the current commit for cat-file?", answers: [
        { text: "HEAD", correct: true, explanation: "Git can resolve this name to the current commit." },
        { text: ".git/objects", correct: false, explanation: "This directory is not an object name." },
        { text: "notes.txt", correct: false, explanation: "A working-tree filename alone does not identify a stored object." },
      ] },
      { question: "Why doesn't git cat-file -p HEAD print the lines inside notes.txt?", answers: [
        { text: "The command only works before a file is committed.", correct: false, explanation: "The command reads stored objects, including commits." },
        { text: "HEAD selects the commit record rather than the file-content object.", correct: true, explanation: "The output depends on which object you select." },
        { text: "The -p option hides all text.", correct: false, explanation: "The -p option displays the selected object's contents." },
      ] },
    ] }],
  },
  {
    id: "remember",
    heading: "Remember",
    paragraphs: [
      "**-t** reports the type.",
      "**-p** displays the contents.",
      "**-s** reports the content size in bytes.",
      "**The selected object** determines which data you inspect.",
    ],
  },
];
