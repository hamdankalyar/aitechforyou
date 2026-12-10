# Git course authoring

- Publish one rebuilt lesson at a time, after the user approves the preceding lesson.
- Repository is the only published lesson in the rebuild so far.
- Status is next; do not publish it or later lessons without confirmation.
- Follow the topic order in the Notion export under `references/git/`.
- Use source notes as background material; never mention Notion or the notebook on learner-facing pages.
- The Repository source is the topic index at `references/git/Git/Repository 3aa74eaee48c8042acb5f7997285e7ca.html`.
- Its child topics are Status, Staging, Commit, and Git log, in that order.
- Internals follows Repository, starting with Different Hashes and Git Plumbing.
- Supplement missing beginner setup with official Git documentation.
- Match the JavaScript course's shared article cards, topic titles, examples, practice, and Remember recap.
- Keep each lesson focused on its own topic; link to prerequisites instead of reteaching them.
- Write explanations as short bullets beginning with a bold term, with one sentence and one idea per bullet.
- Include flashcards and a short test in every lesson.
- Choose the number of cards and questions from the concepts being taught, without a fixed quota or filler.
- Give each test question exactly one correct answer and explain every option.
- Register published articles in `content/git-course-articles.ts` and their order in `content/git-course.ts`.
- Keep retired course URLs out of the published catalog and sitemap; redirect them while the course is rebuilt.
- Run `npm run typecheck` and `node topics/git/scripts/check-git-course.mjs http://localhost:3000` after changes.
