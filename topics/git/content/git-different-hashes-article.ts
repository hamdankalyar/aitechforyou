import type { ArticleSection } from "@/lib/articles";

export const gitDifferentHashesSections: ArticleSection[] = [
  {
    id: "same-files",
    heading: "Same files, different commits",
    paragraphs: [
      "**Two learners** can commit identical reading-list files and receive different commit hashes.",
      "**The file contents** are only part of what identifies a commit.",
      { text: "**Git log** introduced reading commit identifiers in the previous lesson.", block: { type: "link", text: "Review Git log if needed", href: "/articles/git-log#commit-hashes" } },
      "**This lesson** explains which stored details affect those identifiers.",
    ],
  },
  {
    id: "commit-inputs",
    heading: "What goes into a commit hash?",
    paragraphs: [
      "**The tree identifier** points to the recorded project snapshot.",
      "**Parent identifiers** connect the commit to its preceding history.",
      "**An initial commit** has no parent.",
      "**The author** identifies who originally wrote the change.",
      "**Author details** include a name, email, and timestamp.",
      "**The committer** identifies who recorded this commit.",
      "**Committer details** include a name, email, and timestamp.",
      "**Stored timestamps** include time-zone offsets.",
      "**The message** is also part of the stored commit data.",
      "**Additional headers** can include a commit signature.",
      "**Git** hashes this data together with an object header describing its type and size.",
      "**The resulting identifier** therefore depends on more than your files.",
    ],
  },
  {
    id: "compare-inputs",
    heading: "Change one detail",
    paragraphs: [
      "**This example** keeps the recorded files identical in both commits.",
      "**All other stored details** stay the same unless the row says otherwise.",
      "**A changed input** produces a different hash in normal use.",
    ],
    blocks: [{ type: "table", caption: "Compare two commits with identical files", columns: ["Detail", "Commit A", "Commit B", "Expected hash result"], rows: [
      ["Message", "Add reading list", "Start reading list", "Different"],
      ["Author email", "maya@example.com", "sam@example.com", "Different"],
      ["Committer timestamp", "14:30:00 +0500", "14:30:01 +0500", "Different"],
      ["Parent", "One preceding commit", "A different preceding commit", "Different"],
      ["Entire stored object", "Unchanged bytes", "The same bytes", "Same with the same hash algorithm"],
    ] }],
  },
  {
    id: "same-object",
    heading: "A hash is calculated, not assigned randomly",
    paragraphs: [
      "**Identical object bytes** produce the same hash under the same algorithm.",
      "**Copying an existing commit** preserves its identifier within the same object format.",
      "**Recreating a commit independently** can change its timestamp, identity, or parent.",
      "**The repository folder name** is not a field in the commit object.",
      "**Different hashes** do not by themselves prove that the recorded files differ.",
      "**A collision** means different inputs produce the same hash.",
      "**Accidental collisions** are extremely unlikely rather than mathematically impossible.",
    ],
  },
  {
    id: "sha-formats",
    heading: "What does SHA mean here?",
    paragraphs: [
      "**SHA** stands for Secure Hash Algorithm.",
      "**SHA-1 repositories** use 40 hexadecimal characters for a full object identifier.",
      "**SHA-256 repositories** use 64 hexadecimal characters for a full object identifier.",
      "**Hexadecimal characters** use the digits 0–9 and letters a–f.",
      "**A commit SHA** is a common name for a commit hash.",
      { text: "**Your repository format** can be checked with this command.", code: "git rev-parse --show-object-format" },
      "**The output** identifies the storage format as sha1 or sha256.",
    ],
  },
  {
    id: "inspect-a-commit",
    heading: "Inspect the details in your own commit",
    paragraphs: [
      "**Practice** uses the existing reading-list repository with its two commits.",
      { text: "**The fuller view** displays both identities and their dates.", code: "git show --no-patch --format=fuller HEAD" },
      "**The --no-patch option** hides the file-change output.",
      "**AuthorDate** belongs to the author information.",
      "**CommitDate** belongs to the committer information.",
      "**These dates** may match for a new commit you created yourself.",
      { text: "**The raw view** also exposes the tree and parent identifiers.", code: "git show --no-patch --format=raw HEAD" },
      "**Find** the tree, parent, author, and committer lines.",
      "**The message** appears below the header fields.",
      { text: "**The previous commit** lets you compare those stored fields.", code: "git show --no-patch --format=raw HEAD~1" },
      "**The first commit** in this exercise has no parent line.",
      "**These inspection commands** leave your history unchanged.",
    ],
  },
  {
    id: "flashcards",
    heading: "Recall the key ideas",
    paragraphs: ["**Flashcards** check which details affect a commit identifier."],
    blocks: [{ type: "flashcards", title: "Different Hashes", cards: [
      { question: "Do identical project files guarantee identical commit hashes?", answer: "No, commit metadata and parents also affect the hash." },
      { question: "Can changing only the commit message change the hash?", answer: "Yes, the message is part of the stored commit data." },
      { question: "Why does the parent identifier matter?", answer: "The commit includes its link to the preceding history." },
      { question: "What happens when identical object bytes use the same hash algorithm?", answer: "They produce the same hash." },
      { question: "Which command shows the repository hash format?", answer: "git rev-parse --show-object-format" },
    ] }],
  },
  {
    id: "quick-check",
    heading: "Short test",
    paragraphs: [
      "**Three questions** check your understanding of different commit hashes.",
      "**Missed questions** can be retried after your score.",
    ],
    blocks: [{ type: "quiz-mode", title: "Different Hashes", questions: [
      { question: "Two learners commit identical files with different author emails; should they expect matching commit hashes?", answers: [
        { text: "Yes, only the files affect the hash.", correct: false, explanation: "The stored author information also contributes to the hash." },
        { text: "No, the stored author information differs.", correct: true, explanation: "Different author emails change the commit data being hashed." },
        { text: "Yes, if the repository folders have the same name.", correct: false, explanation: "The repository folder name is not part of the commit object." },
      ] },
      { question: "The complete stored commit object and hash algorithm are unchanged; what happens to the hash?", answers: [
        { text: "It stays the same.", correct: true, explanation: "Hashing the same bytes with the same algorithm is deterministic." },
        { text: "It changes randomly each time.", correct: false, explanation: "Git calculates the identifier from the object data." },
        { text: "It changes whenever git log runs.", correct: false, explanation: "Reading history does not change the stored commit object." },
      ] },
      { question: "Which stored detail connects a commit to its preceding history?", answers: [
        { text: "The repository folder name.", correct: false, explanation: "The folder name does not identify the preceding commit." },
        { text: "The log display format.", correct: false, explanation: "Display formatting does not alter the stored history." },
        { text: "The parent commit identifier.", correct: true, explanation: "A parent identifier links the commit to a preceding commit." },
      ] },
    ] }],
  },
  {
    id: "remember",
    heading: "Remember",
    paragraphs: [
      "**Matching files** are not enough to guarantee matching commit identifiers.",
      "**Metadata and parents** also contribute to a commit hash.",
      "**The same complete input** gives the same result under the same algorithm.",
    ],
  },
];
