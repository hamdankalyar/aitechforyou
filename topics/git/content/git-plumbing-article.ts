import type { ArticleSection } from "@/lib/articles";

export const gitPlumbingSections: ArticleSection[] = [
  {
    id: "beneath-the-commands",
    heading: "Look beneath everyday Git commands",
    paragraphs: [
      "**Porcelain** is the name for Git commands designed around everyday workflows.",
      "**git add and git commit** are familiar porcelain commands.",
      "**Plumbing** refers to lower-level tools for working with Git internals.",
      "**This lesson** follows an object identifier to its storage location.",
      { text: "**Different Hashes** explains what affects the identifier itself.", block: { type: "link", text: "Review hash inputs if needed", href: "/articles/git-different-hashes" } },
    ],
  },
  {
    id: "object-store",
    heading: "Find the object store",
    paragraphs: [
      "**The object store** normally lives at .git/objects in our practice repository.",
      "**Branch and tag references** are stored separately from object contents.",
      { text: "**The actual object-store path** can be requested from Git.", code: "git rev-parse --git-path objects" },
      { text: "**Typical output** in the root of our practice repository is this path.", code: ".git/objects" },
      "**Other repository layouts** can return a different path.",
    ],
  },
  {
    id: "split-the-hash",
    heading: "Split a loose object hash into a path",
    paragraphs: [
      "**A loose object** is stored in its own compressed file.",
      { text: "**This example** uses the following full object hash.", code: "5ba786fcc93e8092831c01e71444b9baa2228a4f" },
      "**Your repository** will usually contain different identifiers.",
      { text: "**The first two characters** become the subfolder name.", code: "5b" },
      { text: "**The remaining characters** become the filename.", code: "a786fcc93e8092831c01e71444b9baa2228a4f" },
      { text: "**The resulting path** sits beneath the object store.", code: ".git/objects/5b/a786fcc93e8092831c01e71444b9baa2228a4f" },
      "**An abbreviated hash** is too short to determine the complete filename.",
    ],
  },
  {
    id: "why-256",
    heading: "Why are there 256 possible subfolders?",
    paragraphs: [
      { text: "**Two hexadecimal positions** provide this many possible prefixes.", code: "16 × 16 = 256" },
      "**The possible prefixes** range from 00 through ff.",
      "**Prefix subfolders** are created as needed.",
      "**Many objects** can share the same two-character prefix.",
      "**The 256 prefixes** do not limit the repository to 256 objects.",
      "**This layout** spreads loose files across subfolders instead of one large directory.",
    ],
  },
  {
    id: "packed-objects",
    heading: "Why might that loose file be missing?",
    paragraphs: [
      "**A packfile** stores many objects together.",
      "**Packfiles** are stored under objects/pack.",
      "**A packed object** does not need a separate file at its loose-object path.",
      "**A missing loose file** therefore does not prove the object was lost.",
      "**The object identifier** stays the same when its storage changes from loose to packed.",
      "**Git commands** can read either storage form.",
    ],
  },
  {
    id: "inspect-storage",
    heading: "Try it yourself",
    paragraphs: [
      "**Practice** continues inside your git-practice folder.",
      { text: "**Locate the object store** from the root of that folder.", code: "git rev-parse --git-path objects" },
      { text: "**The current commit identifier** is printed in full by this command.", code: "git rev-parse HEAD" },
      "**Split your identifier** after its first two characters.",
      "**Combine those parts** with the object-store path to predict the loose-object location.",
      "**Your file browser** can check whether that path exists.",
      "**Hidden files** may need to be shown to see .git.",
      "**Compressed object files** are not ordinary text files to edit.",
      { text: "**The storage report** counts loose and packed objects.", code: "git count-objects -v" },
      "**count** reports the number of loose objects.",
      "**in-pack** reports the number of objects stored in packs.",
      "**packs** reports the number of packfiles.",
      "**These counts** describe objects rather than only commits.",
      "**Your numbers** depend on the repository and its maintenance history.",
      "**These commands** inspect storage without changing it.",
      "**The next lesson** uses cat-file to read an object through Git.",
    ],
  },
  {
    id: "flashcards",
    heading: "Flashcards",
    paragraphs: ["**Flashcards** check how a loose object maps to its path."],
    blocks: [{ type: "flashcards", title: "Git Plumbing", cards: [
      { question: "What does plumbing refer to in Git?", answer: "Lower-level tools for working with Git internals." },
      { question: "Which hash characters name a loose object's subfolder?", answer: "The first two characters." },
      { question: "What names the loose object file inside that subfolder?", answer: "The remaining characters of the full hash." },
      { question: "Why are there 256 possible hash prefixes?", answer: "Two hexadecimal characters provide 16 × 16 combinations." },
      { question: "Must every stored object have a separate loose file?", answer: "No, an object can be stored in a packfile." },
    ] }],
  },
  {
    id: "quick-check",
    heading: "Short test",
    paragraphs: [
      "**Choose an answer** for each object-storage question.",
      "**Missed questions** can be retried after your score.",
    ],
    blocks: [{ type: "quiz-mode", title: "Git Plumbing", questions: [
      { question: "A loose object hash begins with 5ba786; which part names its immediate subfolder?", answers: [
        { text: "5b", correct: true, explanation: "The first two hash characters form the subfolder name." },
        { text: "5ba786", correct: false, explanation: "The directory prefix uses two characters, not six." },
        { text: "a786", correct: false, explanation: "Those characters begin the filename after the 5b prefix." },
      ] },
      { question: "Inside the prefix subfolder, what names the loose object file?", answers: [
        { text: "The original project filename.", correct: false, explanation: "Object files use identifiers rather than working-tree filenames." },
        { text: "The rest of the full hash after the first two characters.", correct: true, explanation: "The two-character folder and remaining filename together reconstruct the full identifier." },
        { text: "The entire hash, including its first two characters.", correct: false, explanation: "The first two characters belong to the folder name." },
      ] },
      { question: "Does the 256-prefix layout limit a repository to 256 objects?", answers: [
        { text: "Yes, each subfolder can hold only one object.", correct: false, explanation: "Multiple loose objects can share a prefix subfolder." },
        { text: "No, each prefix can be shared by many objects.", correct: true, explanation: "The remaining hash characters distinguish files within that subfolder." },
        { text: "Yes, Git deletes the oldest object after that.", correct: false, explanation: "Prefix counts do not impose that object limit." },
      ] },
      { question: "Git can read a commit, but its predicted loose-object file is absent; what could explain this?", answers: [
        { text: "The commit must be lost.", correct: false, explanation: "Git may be reading the object from a packfile." },
        { text: "Git must have renamed the commit hash.", correct: false, explanation: "Packing does not change the object identifier." },
        { text: "The object is stored in a packfile.", correct: true, explanation: "Packed objects do not require separate loose files." },
      ] },
      { question: "A storage report shows count: 9, in-pack: 20, and packs: 1; what does count: 9 mean?", answers: [
        { text: "There are nine commits in history.", correct: false, explanation: "The count includes loose objects of all types." },
        { text: "There are nine packfiles.", correct: false, explanation: "The packs field reports one packfile in this example." },
        { text: "There are nine loose objects.", correct: true, explanation: "The count field measures objects stored as separate loose files." },
      ] },
    ] }],
  },
  {
    id: "remember",
    heading: "Remember",
    paragraphs: [
      "**Loose-object paths** split the full hash after two characters.",
      "**Prefix subfolders** organize objects without limiting their total number to 256.",
      "**Packfiles** provide another storage form for the same objects.",
    ],
  },
];
