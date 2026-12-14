import type { ArticleSection } from "@/lib/articles";

export const gitRebaseSections: ArticleSection[] = [
  {
    id: "replay-your-work", heading: "Replay your work onto a newer base",
    paragraphs: [
      "**Rebase** reapplies a branch's changes on top of another base tip.",
      "**The replayed commits** receive new identifiers when their parents change.",
      "**The rebased branch** moves to the final replayed commit.",
      "**The base branch** does not move during this operation.",
      { text: "**This diagram** shows two commits replayed after a new base commit.", code: "Before:\n      D -- E  (work)\n     /\nA -- B -- C  (base)\n\nAfter:\nA -- B -- C -- D' -- E'  (work)\n          |\n         base" },
      "**D' and E'** represent replayed versions of D and E.",
      "**This ordinary rebase** adds no merge commit.",
    ],
  },
  {
    id: "choose-the-history", heading: "Choose when to rebase",
    paragraphs: [
      "**Private feature work** is a useful place to rebase onto updated shared work.",
      "**Shared commits** may already be the starting point for someone else's changes.",
      "**Rewriting those commits** can leave collaborators following different histories.",
      "**Keep shared history intact** when other people depend on its existing commits.",
      { text: "**The previous lesson** explains integrating histories without replacing their existing commits.", block: { type: "link", text: "Review Git Merge if needed", href: "/articles/git-merge" } },
      "**The replayed section** becomes linear in this example.",
      "**Earlier merge commits** already in the base history remain there.",
    ],
  },
  {
    id: "prepare-local-work", heading: "Prepare two local changes",
    paragraphs: [
      "**Practice** starts on the receiving branch left by the Git Merge lesson.",
      "**Two new local branches** will model your feature work and its updated base.",
      { text: "**Check your working tree** before beginning.", code: "git status" },
      "**Start clean** so only the intended practice changes enter these commits.",
      { text: "**Create the work branch** from your current history.", code: "git switch -c rebase-work" },
      { text: "**Create rebase-note.txt** with this line in your editor.", code: "Draft a local change." },
      { text: "**Record the first change** on the work branch.", code: 'git add rebase-note.txt\ngit commit -m "Draft a local note"' },
      { text: "**Append a second line** to the same file.", code: "Refine the local change." },
      { text: "**Save and record the refinement** as another commit.", code: 'git add rebase-note.txt\ngit commit -m "Refine the local note"' },
    ],
  },
  {
    id: "update-the-base", heading: "Give the base its own update",
    paragraphs: [
      { text: "**Return to your original branch** before creating the base example.", code: "git switch -" },
      { text: "**Create the base branch** at that original point.", code: "git switch -c rebase-base" },
      { text: "**Create base-update.txt** with this line.", code: "The base has a new update." },
      { text: "**Record the base update** separately from your feature work.", code: 'git add base-update.txt\ngit commit -m "Add a base update"' },
      "**The two branches** now contain different work beyond their shared starting point.",
    ],
  },
  {
    id: "try-it-yourself", heading: "Try it yourself",
    paragraphs: [
      { text: "**Select the work branch** whose commits you want to replay.", code: "git switch rebase-work" },
      { text: "**Save these two identifiers** somewhere for comparison.", code: "git rev-parse HEAD~1 HEAD" },
      "**The first identifier** belongs to the draft commit.",
      "**The second identifier** belongs to its refinement.",
      { text: "**Replay that work** onto the updated base.", code: "git rebase rebase-base" },
      "**rebase-work** remains your current branch after success.",
      "**Both practice files** should now exist in the working folder.",
      { text: "**Compare the new identifiers** with the two you saved.", code: "git rev-parse HEAD~1 HEAD" },
      "**Both identifiers** should differ from their earlier versions.",
      "**The two lines** in rebase-note.txt should still be present.",
      { text: "**Check the new parent chain** with the familiar graph view.", code: "git log --oneline --graph --parents -3" },
      "**The refinement** follows the replayed draft.",
      "**The replayed draft** follows the base update.",
      { text: "**Compare the new starting point** with the base branch's tip.", code: "git rev-parse HEAD~2 rebase-base" },
      "**These identifiers** should match.",
      { text: "**Check the completed state** before leaving the exercise.", code: "git status" },
      "**The working tree** should be clean.",
    ],
  },
  {
    id: "if-replay-stops", heading: "Know what a paused rebase means",
    paragraphs: [
      "**A conflict** can stop replay at a particular commit.",
      "**git status** reports the unfinished rebase.",
      "**Resolving the affected files** comes before staging those resolutions.",
      { text: "**Continue after resolution** with this command.", code: "git rebase --continue" },
      { text: "**Cancel the unfinished rebase** to restore the branch's pre-rebase state.", code: "git rebase --abort" },
      "**--skip** omits the current replayed commit's patch.",
      "**Skipping** is not a general way to keep both sides of a conflict.",
      "**This exercise** uses different filenames to avoid an intentional conflict.",
    ],
  },
  {
    id: "flashcards", heading: "Flashcards",
    paragraphs: ["**Flashcards** check replay direction and history changes."],
    blocks: [{ type: "flashcards", title: "Rebase", cards: [
      { question: "What does rebase do to your branch's changes?", answer: "Replays them onto another base tip." },
      { question: "Which branch should be current in this exercise?", answer: "rebase-work, whose commits will be replayed." },
      { question: "Why do the replayed commits get new identifiers here?", answer: "Their parent relationships change when they are replayed onto the new base." },
      { question: "Does rebasing rebase-work move rebase-base?", answer: "No, the base branch stays at its existing tip." },
      { question: "Why avoid rewriting commits that collaborators use?", answer: "Their work may still depend on the original history." },
      { question: "How do you cancel an unfinished rebase?", answer: "Run git rebase --abort." },
    ] }],
  },
  {
    id: "quick-check", heading: "Short test",
    paragraphs: ["**Choose an answer** for each rebase scenario.", "**Missed questions** can be retried after your score."],
    blocks: [{ type: "quiz-mode", title: "Rebase", questions: [
      { question: "While on rebase-work, what does git rebase rebase-base replay?", answers: [
        { text: "The work branch's changes onto the updated base.", correct: true, explanation: "The current branch supplies the work being replayed." },
        { text: "The base branch's update onto the work branch.", correct: false, explanation: "The argument selects the base rather than the branch to rewrite." },
        { text: "Every commit in every branch.", correct: false, explanation: "This rebase operates on the selected work relative to the base." },
      ] },
      { question: "Why are the draft and refinement identifiers different after this rebase?", answers: [
        { text: "Git renamed their files.", correct: false, explanation: "The filenames remain unchanged in this exercise." },
        { text: "The replayed commits have different parents.", correct: true, explanation: "The new parent chain changes the stored commit data." },
        { text: "Git removed their messages.", correct: false, explanation: "The practice commit messages are retained." },
      ] },
      { question: "Where does rebase-base point after the successful operation?", answers: [
        { text: "At the replayed refinement.", correct: false, explanation: "That is the new tip of rebase-work." },
        { text: "At the old draft commit.", correct: false, explanation: "Rebase does not move the base branch backward." },
        { text: "At the same base-update commit as before.", correct: true, explanation: "The base branch itself is not changed." },
      ] },
      { question: "Does this rebase add a new two-parent merge commit?", answers: [
        { text: "No, the two replayed commits form a chain after the base update.", correct: true, explanation: "This ordinary replay integrates the changes without a new merge commit." },
        { text: "Yes, one merge commit per replayed change.", correct: false, explanation: "These replayed commits each have one parent." },
        { text: "Yes, it replaces every earlier merge in the repository.", correct: false, explanation: "The existing base history remains intact." },
      ] },
      { question: "Which situation best fits the rebase workflow taught here?", answers: [
        { text: "Rewriting shared main commits that teammates already use.", correct: false, explanation: "Their work can depend on the existing identifiers." },
        { text: "Updating private feature commits onto a newer base.", correct: true, explanation: "The replay changes your own unpublished line of work." },
        { text: "Downloading changes without contacting a remote.", correct: false, explanation: "Rebase uses the history already available locally." },
      ] },
      { question: "A rebase stops with a conflict and you want to cancel; which command fits?", answers: [
        { text: "git rebase --continue", correct: false, explanation: "Continue resumes replay after resolving the problem." },
        { text: "git rebase --skip", correct: false, explanation: "Skip omits the current patch and carries on." },
        { text: "git rebase --abort", correct: true, explanation: "Abort restores the branch to its pre-rebase state." },
      ] },
      { question: "What does --skip do during a paused rebase?", answers: [
        { text: "Omits the current patch from the replay.", correct: true, explanation: "Its changes may therefore be absent from the resulting work." },
        { text: "Automatically keeps both conflicting versions.", correct: false, explanation: "Skip does not resolve the conflict by combining both sides." },
        { text: "Restores the entire original branch and stops.", correct: false, explanation: "That describes abort rather than skip." },
      ] },
    ] }],
  },
  {
    id: "remember", heading: "Remember",
    paragraphs: [
      "**Rebase** replays work onto a different base.",
      "**Replayed commits** have new identifiers in this exercise.",
      "**The base branch** stays unchanged.",
      "**Shared history** needs coordination rather than casual rewriting.",
    ],
  },
];
