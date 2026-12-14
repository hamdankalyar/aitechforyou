import type { ArticleSection } from "@/lib/articles";

export const gitRemotesSections: ArticleSection[] = [
  {
    id: "name-another-repository", heading: "Give another repository a local name",
    paragraphs: [
      "**A remote** is a named connection to another Git repository.",
      "**Its address** can be a local filesystem path or a server URL.",
      "**origin** is a conventional name rather than a required keyword.",
      "**GitHub** is one possible host for a remote repository.",
      "**Git repositories** can record local commits independently of that host.",
      "**This exercise** uses two folders on your computer.",
    ],
  },
  {
    id: "prepare-receiver", heading: "Create a separate receiving repository",
    paragraphs: [
      "**Begin inside git-practice** after the Reset lesson.",
      "**The source repository** should still contain rebase-work.",
      { text: "**Create a sibling repository** using the setup commands you already know.", code: "cd ..\nmkdir remote-practice\ncd remote-practice\ngit init" },
      "**remote-practice** is the receiving repository for this lesson.",
      "**git-practice** supplies the existing recorded history.",
      { text: "**The folders** should have this relationship.", code: "parent folder\n  |-- git-practice       (source)\n  `-- remote-practice    (receiver)" },
      "**Keep subsequent commands** inside remote-practice until instructed otherwise.",
    ],
  },
  {
    id: "add-a-remote", heading: "Save the connection",
    paragraphs: [
      { text: "**Register the source** under the name origin.", code: "git remote add origin ../git-practice" },
      "**../git-practice** points to the sibling source folder.",
      "**Adding this remote** saves the connection without transferring history yet.",
      { text: "**Inspect the saved addresses** with this command.", code: "git remote -v" },
      { text: "**Expected output** shows the address for both operation types.", code: "origin  ../git-practice (fetch)\norigin  ../git-practice (push)" },
      "**The fetch line** identifies where Git reads remote history.",
      "**The push line** identifies the configured destination for sending work.",
      "**Listing an address** does not prove write access or perform a push.",
    ],
  },
  {
    id: "fetch-history", heading: "Fetch the recorded history",
    paragraphs: [
      { text: "**Fetch from the named source** with this command.", code: "git fetch origin" },
      "**Git** transfers needed objects into the receiving repository.",
      "**The default remote setup** creates or updates origin-prefixed references for the source's branches.",
      "**Your current local branch** is not advanced by this fetch.",
      "**Your working files** are not checked out or replaced by this command.",
      "**Fetched objects** can therefore exist without their project files appearing in the working folder.",
      "**Uncommitted source edits** are not transferred as branch history.",
      { text: "**Inspect the fetched branch names** with the command from Branching.", code: "git branch -r" },
      "**origin/rebase-work** should appear among the fetched names.",
    ],
  },
  {
    id: "try-it-yourself", heading: "Try it yourself",
    paragraphs: [
      { text: "**Read the fetched branch's latest commits** without switching to it.", code: "git log --oneline -3 origin/rebase-work" },
      "**The newest message** should be Refine the local note.",
      "**The next two messages** should be Draft a local note and Add a base update.",
      { text: "**Inspect a recorded file** using the fetched reference.", code: 'git cat-file -p "origin/rebase-work:rebase-note.txt"' },
      "**The two practice lines** should appear in the terminal.",
      "**This inspection** does not create rebase-note.txt in the receiving folder.",
      { text: "**Check the local state** after inspecting the history.", code: "git status" },
      "**No commits yet** is expected for this receiver's current local branch.",
      "**The fetched references** have history even though your local branch has no commit yet.",
      "**Remote logs** show locally fetched history rather than querying the source live.",
      "**Fetch again** when you need to update that view after source commits change.",
    ],
  },
  {
    id: "fetch-and-pull", heading: "Separate fetching from integration",
    paragraphs: [
      "**Fetch** brings in available history for inspection.",
      "**Pull** first fetches and then attempts to integrate a selected remote branch.",
      "**Integration** follows the chosen options and configuration.",
      "**A successful integration** can change your current branch and working files.",
      "**These are different operations** even when the final project contents look familiar.",
    ],
    blocks: [{ type: "table", caption: "Fetching versus pulling", columns: ["Operation", "Fetches history", "Integrates into current branch"], rows: [
      ["git fetch origin", "Yes", "No"],
      ["git pull", "Yes", "Attempts fast-forward, merge, or rebase according to its options"],
    ] }],
  },
  {
    id: "remove-connection", heading: "Remove the connection, keep the source",
    paragraphs: [
      { text: "**Remove the practice remote** from remote-practice.", code: "git remote remove origin" },
      "**The origin configuration** is removed from this receiving repository.",
      "**Its remote-tracking references** are removed too.",
      "**The source repository** and its branches remain intact.",
      "**Removing a remote** does not delete the source folder or a hosted project.",
      { text: "**Verify the connection is gone** with these commands.", code: "git remote -v\ngit branch -r" },
      "**Both commands** should print nothing in this practice receiver.",
      { text: "**Return to your original practice repository** when finished.", code: "cd ../git-practice" },
    ],
  },
  {
    id: "flashcards", heading: "Flashcards",
    paragraphs: ["**Flashcards** check remote connections and fetched history."],
    blocks: [{ type: "flashcards", title: "Git Remote", cards: [
      { question: "Must a remote repository be hosted on GitHub?", answer: "No, a remote address can also be a local repository path or another server." },
      { question: "What does git remote add origin ADDRESS do?", answer: "Saves a remote connection named origin without fetching by itself." },
      { question: "Does ordinary git fetch origin update your working files?", answer: "No, it retrieves history and updates remote-tracking references." },
      { question: "Does git log origin/rebase-work query the source live?", answer: "No, it reads the locally fetched history." },
      { question: "What does pull add to fetching?", answer: "An attempt to integrate remote history into the current branch." },
      { question: "Does removing origin delete the source repository?", answer: "No, it removes the receiver's connection and associated remote-tracking references." },
    ] }],
  },
  {
    id: "quick-check", heading: "Short test",
    paragraphs: ["**Choose an answer** for each remote scenario.", "**Missed questions** can be retried after your score."],
    blocks: [{ type: "quiz-mode", title: "Git Remote", questions: [
      { question: "What does origin mean in git remote add origin ../git-practice?", answers: [
        { text: "A required GitHub account name.", correct: false, explanation: "This exercise connects to a folder without a hosting account." },
        { text: "The local name chosen for this connection.", correct: true, explanation: "origin is a convention rather than a required name." },
        { text: "The branch that must be checked out.", correct: false, explanation: "A remote name identifies a repository connection." },
      ] },
      { question: "Does adding this remote immediately copy its commits?", answers: [
        { text: "No, fetching is the separate next step.", correct: true, explanation: "The add command used here only registers the remote." },
        { text: "Yes, it checks out every source branch.", correct: false, explanation: "Saving a remote does not check out branches." },
        { text: "Yes, it merges the source into the current branch.", correct: false, explanation: "Adding a connection does not integrate history." },
      ] },
      { question: "After fetching, the log works but rebase-note.txt is absent from the receiver; why?", answers: [
        { text: "The fetch must have failed.", correct: false, explanation: "A readable fetched log shows history is available locally." },
        { text: "Git deleted the source file.", correct: false, explanation: "Fetching does not delete source files." },
        { text: "Fetching stored history without checking out the project files.", correct: true, explanation: "Objects and remote-tracking references can exist independently of the working files." },
      ] },
      { question: "Someone adds a source commit after your fetch; does a new git log origin/rebase-work show it automatically?", answers: [
        { text: "Yes, log always contacts the source.", correct: false, explanation: "The log reads local history." },
        { text: "No, fetch again to update that remote-tracking view.", correct: true, explanation: "The local record can lag behind the source." },
        { text: "Only if you rename origin.", correct: false, explanation: "Renaming a connection does not retrieve new commits." },
      ] },
      { question: "Which operation also attempts to integrate the fetched history?", answers: [
        { text: "git pull", correct: true, explanation: "Pull fetches and then attempts integration according to its options and configuration." },
        { text: "git remote -v", correct: false, explanation: "This lists configured addresses." },
        { text: "git fetch origin", correct: false, explanation: "This fetch does not integrate history into your local branch." },
      ] },
      { question: "What happens when you remove origin from remote-practice?", answers: [
        { text: "The sibling git-practice folder is deleted.", correct: false, explanation: "Remote removal edits the receiver rather than deleting the source." },
        { text: "Every source branch is deleted.", correct: false, explanation: "The source repository remains unchanged." },
        { text: "The connection and its remote-tracking references are removed locally.", correct: true, explanation: "This does not delete the repository at the saved address." },
      ] },
    ] }],
  },
  {
    id: "remember", heading: "Remember",
    paragraphs: [
      "**A remote name** identifies a saved repository address.",
      "**Fetch** retrieves history without checking it out.",
      "**Remote logs** read the locally fetched view.",
      "**Removing a connection** leaves the source repository intact.",
    ],
  },
];
