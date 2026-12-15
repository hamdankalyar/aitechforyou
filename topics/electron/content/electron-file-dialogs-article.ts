import type { ArticleSection } from "@/lib/articles";

export const openFileCode = `import { dialog, type BrowserWindow } from 'electron';
import { readFile } from 'node:fs/promises';

async function showOpenDialog(browserWindow: BrowserWindow) {
  const result = await dialog.showOpenDialog(browserWindow, {
    properties: ['openFile'],
    filters: [
      { name: 'Markdown Files', extensions: ['md', 'markdown'] },
    ],
  });

  if (result.canceled) return;

  const [filePath] = result.filePaths;
  if (!filePath) return;

  return filePath;
}

async function openFile(filePath: string) {
  const content = await readFile(filePath, 'utf8');
  return { filePath, content };
}

async function chooseAndOpenFile(browserWindow: BrowserWindow) {
  try {
    const filePath = await showOpenDialog(browserWindow);
    if (!filePath) return;

    const file = await openFile(filePath);
    console.log(file.content);
    return file;
  } catch (error) {
    console.error('Could not open the file:', error);
  }
}`;

export const electronFileDialogsSections: ArticleSection[] = [
  {
    id: "the-file-opening-flow",
    heading: "Start with a native file dialog",
    paragraphs: [
      "**Firesale** needs to open Markdown documents from disk.",
      "**This lesson** opens a native dialog from the main process.",
      "**The selected file** is read with Node.js.",
      "**The content** appears in the terminal for now.",
      {
        text: "**The eventual flow** starts with the Open File button.",
        bullets: [
          "**The renderer** requests a file through IPC.",
          "**The main process** shows the dialog.",
          "**Node.js** reads the selected path.",
          "**The main process** sends the content back.",
          "**The renderer** displays the document in the DOM.",
        ],
      },
      "**The button connection** comes in a later lesson.",
    ],
  },
  {
    id: "dialog-module",
    heading: "Use Electron's dialog module",
    paragraphs: [
      "**dialog** provides native operating system dialogs.",
      "**Open dialogs** let users choose paths.",
      "**Save dialogs** let users choose a destination.",
      "**The main process** owns these native operations.",
      "**showOpenDialog** returns a Promise.",
      "**await** waits for the user's choice inside an async function.",
      {
        text: "**The first experiment** logs the dialog result.",
        block: {
          type: "command", label: "src/main.ts",
          command: "import { dialog } from 'electron';\n\nasync function showOpenDialog() {\n  const result = await dialog.showOpenDialog({\n    properties: ['openFile'],\n  });\n\n  console.log(result);\n}",
        },
      },
      "**The experiment** must run after Electron is ready.",
    ],
  },
  {
    id: "dialog-properties",
    heading: "Choose what the dialog allows",
    paragraphs: [
      "**properties** is an array of dialog features.",
      "**openFile** permits file selection.",
      "**openDirectory** permits directory selection.",
      "**multiSelections** permits more than one selected path.",
      "**Single selection** is used when multiSelections is absent.",
      {
        text: "**Multiple files** require the multiSelections option.",
        block: {
          type: "command", label: "Inside an async function",
          command: "const result = await dialog.showOpenDialog({\n  properties: ['openFile', 'multiSelections'],\n});",
        },
      },
      {
        text: "**Native options** depend on the operating system.",
        bullets: [
          "**showHiddenFiles** shows hidden files on macOS and Windows.",
          "**createDirectory** allows directory creation on macOS.",
          "**dontAddToRecent** skips the recent documents list on Windows.",
        ],
      },
      "**Windows and Linux** use a directory picker if openFile and openDirectory are combined.",
    ],
  },
  {
    id: "dialog-result",
    heading: "Check cancellation before using a path",
    paragraphs: [
      "**canceled** is true when the user dismisses the dialog.",
      "**filePaths** contains the selected paths.",
      "**The array** is used even for a single selected file.",
      {
        text: "**A successful selection** returns a result shaped like this.",
        block: {
          type: "command", label: "Example result",
          command: "{\n  canceled: false,\n  filePaths: ['/Users/you/Documents/notes.md']\n}",
        },
      },
      "**Cancellation** is a normal outcome.",
      {
        text: "**An early return** stops the operation without reading a file.",
        block: {
          type: "command", label: "Inside the dialog helper",
          command: "if (result.canceled) return;\n\nconst [filePath] = result.filePaths;\nif (!filePath) return;",
        },
      },
      "**The second guard** also handles an empty paths array.",
    ],
  },
  {
    id: "markdown-filters",
    heading: "Filter the picker to Markdown files",
    paragraphs: [
      "**filters** limits the file types offered by the picker.",
      "**name** describes a filter in supported native interfaces.",
      "**extensions** lists the allowed filename endings.",
      "**Extension values** omit the leading dot.",
      {
        text: "**Markdown Files** accepts md and markdown extensions.",
        block: {
          type: "command", label: "Inside an async function",
          command: "const result = await dialog.showOpenDialog({\n  properties: ['openFile'],\n  filters: [\n    { name: 'Markdown Files', extensions: ['md', 'markdown'] },\n  ],\n});",
        },
      },
      "**Windows** displays the filter name in its file-type selector.",
      "**macOS** does not show the same file-type selector.",
      "**A PNG screenshot** should be unavailable under this filter.",
      "**A txt extension** can be added if the app supports plain text.",
      "**Filters** do not validate a file's contents.",
      "**Read errors** still need handling.",
    ],
  },
  {
    id: "read-file",
    heading: "Read the chosen file with Node.js",
    paragraphs: [
      "**The main process** has access to Node.js modules.",
      "**node:fs/promises** exposes Promise-based file operations.",
      "**readFile** reads the selected file.",
      "**utf8** decodes its contents as text.",
      "**No encoding** makes readFile return a Buffer.",
      {
        text: "**A reusable reader** accepts a path as a string.",
        block: {
          type: "command", label: "src/main.ts",
          command: "import { readFile } from 'node:fs/promises';\n\nasync function openFile(filePath: string) {\n  const content = await readFile(filePath, 'utf8');\n  return { filePath, content };\n}",
        },
      },
      "**Electron** bundles a particular Node.js version.",
      "**Available Node APIs** depend on that bundled version.",
    ],
  },
  {
    id: "separate-choosing-and-reading",
    heading: "Separate choosing a path from reading it",
    paragraphs: [
      "**showOpenDialog** chooses a path.",
      "**openFile** reads a known path.",
      "**chooseAndOpenFile** connects those two operations.",
      "**A menu command** can reuse the same flow later.",
      "**A dropped file** can eventually use the reader without opening a dialog.",
      "**BrowserWindow** is the TypeScript type of the parent window.",
      "**string** is the TypeScript type of the file path.",
      {
        text: "**The combined helpers** belong in the main process file.",
        block: { type: "command", label: "src/main.ts", command: openFileCode },
      },
      "**The catch block** reports failures in the terminal.",
      "**The returned object** keeps the path alongside the text.",
    ],
  },
  {
    id: "parent-window",
    heading: "Attach the dialog to its window",
    paragraphs: [
      "**The first argument** can be the parent BrowserWindow.",
      "**The options object** becomes the second argument.",
      {
        text: "**A parent window** makes the dialog modal to that window.",
        block: {
          type: "command", label: "Inside an async function",
          command: "const result = await dialog.showOpenDialog(mainWindow, {\n  properties: ['openFile'],\n});",
        },
      },
      "**macOS** presents the attached dialog as a window sheet.",
      "**The sheet animation** varies across macOS versions.",
      "**Windows and Linux** use their own native presentation.",
      "**TypeScript** catches a missing window argument in our typed helper.",
    ],
  },
  {
    id: "try-the-flow",
    heading: "Try the flow when the window opens",
    paragraphs: [
      "**The Forge app** already creates mainWindow after Electron is ready.",
      "**The existing ready-to-show handler** is the temporary trigger.",
      {
        text: "**Replace that handler** with this version inside createWindow.",
        block: {
          type: "command", label: "src/main.ts",
          command: "mainWindow.once('ready-to-show', () => {\n  mainWindow.show();\n  mainWindow.focus();\n  void chooseAndOpenFile(mainWindow);\n});",
        },
      },
      "**The window** should still be created with show: false.",
      "**Restart the app** after changing its main process code.",
      "**Choose a Markdown file** to print its text in the terminal.",
      "**Cancel the picker** to check that no file is read.",
      "**Try selecting a screenshot** to check the filter.",
      "**Try selecting two files** to check single selection.",
      "**Renderer hot reloading** is handled by the configured Vite or Webpack setup.",
      "**Main process restarting** depends on the development tooling.",
      "**A watcher such as Nodemon** can automate restarts when configured for the app's start command.",
      "**Manual restarts** keep this experiment predictable.",
    ],
  },
  {
    id: "remember",
    heading: "Remember the boundaries",
    paragraphs: [
      "**dialog** chooses a path through the native picker.",
      "**Cancellation** stops the file-opening flow.",
      "**readFile** loads the text in the main process.",
      "**Separate helpers** allow other ways to open documents later.",
      "**IPC** will connect this work to the renderer in a later lesson.",
    ],
  },
  {
    id: "flashcards",
    heading: "Flashcards: recall the big ideas",
    paragraphs: [
      "**Read the question** on each card.",
      "**Recall the answer** before revealing it.",
      "**Compare your answer** with the explanation.",
    ],
    blocks: [{
      type: "flashcards",
      title: "File dialogs and reading files",
      cards: [
        {
          question: "What Electron module provides the ability to open file dialogs and save dialogs?",
          answer: "- **dialog** provides native file dialogs.\n- **Open dialogs** select existing paths.\n- **Save dialogs** choose a destination.\n- **Options** customize their behavior.",
        },
        {
          question: "What method is used to display a file open dialog in Electron, and what does it return?",
          answer: "- **dialog.showOpenDialog()** displays the picker.\n- **The Promise** resolves to a result object.\n- **canceled** records whether the user dismissed it.\n- **filePaths** contains the selected paths.",
        },
        {
          question: "How can you restrict the types of files a user can select in an Electron file dialog?",
          answer: "- **filters** configures the allowed file types.\n- **name** labels each filter.\n- **extensions** lists endings without dots.",
          code: "const result = await dialog.showOpenDialog({\n  filters: [\n    { name: 'Markdown Files', extensions: ['md', 'markdown'] },\n  ],\n});",
          codeLabel: "Inside an async function",
        },
        {
          question: "What Node.js module and method can be used to read file contents in an Electron main process?",
          answer: "- **fs** provides file system operations.\n- **node:fs/promises** exposes its Promise-based API.\n- **readFile()** reads the file.\n- **utf8** returns text instead of a Buffer.",
          code: "import { readFile } from 'node:fs/promises';\n\nconst content = await readFile(filePath, 'utf8');",
          codeLabel: "Main process module",
        },
        {
          question: "How can you attach a file dialog to a specific browser window in Electron on macOS?",
          answer: "- **The BrowserWindow instance** goes in the first argument.\n- **The options object** goes in the second argument.\n- **macOS** displays the attached dialog as a sheet.",
          code: "const result = await dialog.showOpenDialog(mainWindow, {\n  properties: ['openFile'],\n});",
          codeLabel: "Inside an async function",
        },
      ],
    }],
  },
  {
    id: "lecture-quiz",
    heading: "Quiz mode: check this lecture",
    paragraphs: [
      "**Choose one answer** for each question.",
      "**The explanation** appears after your choice.",
      "**Your score** appears at the end.",
      "**Missed questions** can be retried.",
    ],
    blocks: [{
      type: "quiz-mode",
      title: "File dialogs and reading files",
      questions: [
        {
          question: "What module is used to open file system dialogs in Electron?",
          answers: [
            { text: "window", correct: false, explanation: "- **window** is the browser global object." },
            { text: "prompt", correct: false, explanation: "- **prompt** requests text in a browser dialog." },
            { text: "filesystem", correct: false, explanation: "- **filesystem** is not the Electron dialog module." },
            { text: "dialog", correct: true, explanation: "- **dialog** provides native file pickers." },
          ],
        },
        {
          question: "In Electron's showOpenDialog, which value should be included in the properties array to allow users to select multiple files?",
          answers: [
            { text: "allowMultiple", correct: false, explanation: "- **allowMultiple** is not a supported dialog property." },
            { text: "multiSelections", correct: true, explanation: "- **multiSelections** enables selecting multiple paths." },
            { text: "multipleFiles", correct: false, explanation: "- **multipleFiles** is not a supported dialog property." },
            { text: "enableMultipleFiles", correct: false, explanation: "- **enableMultipleFiles** is not a supported dialog property." },
          ],
        },
        {
          question: "How can you restrict file types in an Electron file open dialog?",
          answers: [
            { text: "By setting the allowedTypes parameter to an array of MIME types", correct: false, explanation: "- **allowedTypes** is not a showOpenDialog option." },
            { text: "By using the filters property with name and extensions", correct: true, explanation: "- **filters** lists the permitted filename extensions." },
            { text: "By configuring the fileTypeRestrictions object", correct: false, explanation: "- **fileTypeRestrictions** is not a showOpenDialog option." },
            { text: "By using acceptedExtensions", correct: false, explanation: "- **acceptedExtensions** is not a showOpenDialog option." },
          ],
        },
        {
          question: "What Node.js module is used to read file contents in Electron's main process?",
          answers: [
            { text: "readFile", correct: false, explanation: "- **readFile** is a function exported by the file system module." },
            { text: "fs", correct: true, explanation: "- **fs** is Node's file system module." },
            { text: "fileReader", correct: false, explanation: "- **fileReader** is not the Node.js file system module." },
            { text: "file", correct: false, explanation: "- **file** is not the Node.js file system module." },
          ],
        },
        {
          question: "What should the helper do when result.canceled is true?",
          answers: [
            { text: "Return without reading a file", correct: true, explanation: "- **Cancellation** ends this operation normally." },
            { text: "Read filePaths[0] anyway", correct: false, explanation: "- **Cancellation** leaves no selected file to read." },
            { text: "Quit the application", correct: false, explanation: "- **Canceling a picker** does not require closing the app." },
            { text: "Treat the result as file contents", correct: false, explanation: "- **The result** contains selection metadata." },
          ],
        },
        {
          question: "Why pass 'utf8' to readFile when loading Markdown?",
          answers: [
            { text: "To restrict the picker to Markdown", correct: false, explanation: "- **filters** configures the picker." },
            { text: "To enable multiple selections", correct: false, explanation: "- **multiSelections** configures multiple selections." },
            { text: "To receive decoded text instead of a Buffer", correct: true, explanation: "- **utf8** selects the text encoding." },
            { text: "To render Markdown as HTML", correct: false, explanation: "- **readFile** does not convert Markdown into HTML." },
          ],
        },
        {
          question: "Why separate choosing a path from opening a file?",
          answers: [
            { text: "To make readFile synchronous", correct: false, explanation: "- **The Promise-based reader** remains asynchronous." },
            { text: "To give the renderer unrestricted file access", correct: false, explanation: "- **The reader** remains in the main process." },
            { text: "To avoid handling read errors", correct: false, explanation: "- **File reads** can still fail." },
            { text: "To reuse the reader for other ways of opening files", correct: true, explanation: "- **A known path** can reach the reader without another picker." },
          ],
        },
        {
          question: "How do you attach an open dialog to mainWindow?",
          answers: [
            { text: "Pass mainWindow before the options object", correct: true, explanation: "- **The first argument** sets the parent window." },
            { text: "Put mainWindow in the extensions array", correct: false, explanation: "- **extensions** contains filename endings." },
            { text: "Call showOpenDialog on document", correct: false, explanation: "- **document** does not expose Electron's dialog API." },
            { text: "Set a sheet property to true", correct: false, explanation: "- **sheet** is not a showOpenDialog option." },
          ],
        },
      ],
    }],
  },
];
