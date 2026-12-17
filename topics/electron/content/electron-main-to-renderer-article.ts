import type { ArticleSection } from "@/lib/articles";

export const sendFileToRendererCode = `async function openFile(
  browserWindow: BrowserWindow,
  filePath: string,
) {
  const content = await readFile(filePath, 'utf8');
  browserWindow.webContents.send('file-opened', content, filePath);
  return { filePath, content };
}

async function chooseAndOpenFile(browserWindow: BrowserWindow) {
  try {
    const filePath = await showOpenDialog(browserWindow);
    if (!filePath) return;

    return await openFile(browserWindow, filePath);
  } catch (error) {
    console.error('Could not open the file:', error);
  }
}`;

export const receiveFileCode = `import { ipcRenderer } from 'electron';

ipcRenderer.on('file-opened', (_event, content: string, filePath: string) => {
  console.log(content, filePath);
});`;

export const displayFileCode = `ipcRenderer.on('file-opened', async (_event, content: string, filePath: string) => {
  const markdownView = document.querySelector<HTMLTextAreaElement>('#markdown');
  const htmlView = document.querySelector<HTMLDivElement>('#html');
  if (!markdownView || !htmlView) return;

  markdownView.value = content;

  try {
    const html = await renderMarkdownToHTML(content);
    htmlView.innerHTML = html;
    console.log('Displayed:', filePath);
  } catch (error) {
    console.error('Could not render Markdown:', error);
  }
});`;

export const electronMainToRendererSections: ArticleSection[] = [
  {
    id: "from-the-terminal-to-the-window",
    heading: "Move the file contents into the window",
    paragraphs: [
      "**The previous lesson** read a Markdown file in the main process.",
      "**The terminal** was the only place showing its contents.",
      "**This lesson** sends that text to a specific renderer process.",
      "**IPC** means inter-process communication.",
      "**Messages** carry data between Electron processes.",
      {
        text: "**The file-opening flow** now reaches the UI.",
        bullets: [
          "**The dialog** chooses a file path.",
          "**The main process** reads the file.",
          "**The preload listener** receives its contents.",
          "**The textarea** displays the Markdown source.",
          "**The preview** displays the rendered HTML.",
        ],
      },
      "**The Open File button** will request files in the next communication lesson.",
    ],
  },
  {
    id: "choose-the-target-window",
    heading: "Keep track of the target window",
    paragraphs: [
      "**BrowserWindow** represents an application window.",
      "**webContents** represents the web content inside it.",
      "**An Electron app** can have multiple windows.",
      "**The window argument** identifies the recipient of the file contents.",
      "**openFile** now takes the window before the file path.",
      "**chooseAndOpenFile** passes its window through to openFile.",
      "**Other entry points** can reuse openFile with their own target window.",
      {
        text: "**Replace these two helpers** from the previous lesson.",
        block: { type: "command", label: "src/main.ts", command: sendFileToRendererCode },
      },
      "**The existing imports** still provide BrowserWindow and readFile.",
      "**showOpenDialog** keeps the previous lesson's file filters.",
      "**Cancellation** still returns before reading a file.",
      "**await** lets the catch block handle a failed read.",
    ],
  },
  {
    id: "send-on-a-channel",
    heading: "Send the message on a named channel",
    paragraphs: [
      "**webContents.send()** sends a message to that window's renderer.",
      "**The first argument** is the channel name.",
      "**The remaining arguments** are the message data.",
      {
        text: "**file-opened** carries the content before the file path.",
        block: {
          type: "command", label: "Inside openFile",
          command: "browserWindow.webContents.send('file-opened', content, filePath);",
        },
      },
      "**A channel** is an application-defined string.",
      "**file-opened** has no built-in meaning in Electron.",
      "**The receiver** must use exactly the same channel name.",
      "**The channel** identifies the kind of message.",
      "**The BrowserWindow instance** determines its destination.",
      "**This send call** does not broadcast to every window.",
      "**ipcMain** is not needed for this direction of communication.",
    ],
  },
  {
    id: "listen-in-preload",
    heading: "Receive the message in preload",
    paragraphs: [
      "**The preload script** runs inside the renderer process.",
      "**Context isolation** separates its JavaScript environment from the page's environment.",
      "**The DOM** is still accessible from preload.",
      "**ipcRenderer** is available to the preload script.",
      "**The ordinary page script** has no direct Electron API access in this setup.",
      "**ipcRenderer.on()** registers a listener for a channel.",
      {
        text: "**The first listener** logs the received values.",
        block: { type: "command", label: "src/preload.ts", command: receiveFileCode },
      },
      "**Forge's configured build** compiles this TypeScript preload.",
      "**The renderer DevTools console** shows this log.",
      "**The terminal** shows logs from the main process.",
      "**Verify the received text** before adding DOM updates.",
    ],
  },
  {
    id: "callback-argument-order",
    heading: "Allow for the event argument",
    paragraphs: [
      "**The callback's first argument** is always the IPC event object.",
      "**content** becomes the callback's second argument.",
      "**filePath** becomes the callback's third argument.",
      "**The channel name** is used when registering the listener.",
      "**The channel name** is not inserted into the callback's data arguments.",
      "**_event** marks the unused event parameter in this example.",
      "**Lint rules** must permit underscore-prefixed unused parameters for that convention to work.",
      "**The string annotations** describe the two payload values.",
      "**Type annotations** do not validate incoming values at runtime.",
    ],
    blocks: [{
      type: "table",
      caption: "The send call and its listener",
      columns: ["Value", "Sender", "Listener"],
      rows: [
        ["file-opened", "First argument to send", "First argument to on"],
        ["IPC event", "Provided by Electron", "First callback argument"],
        ["content", "Second argument to send", "Second callback argument"],
        ["filePath", "Third argument to send", "Third callback argument"],
      ],
    }],
  },
  {
    id: "keep-the-listener-ready",
    heading: "Register the listener before sending",
    paragraphs: [
      "**A message** needs an active listener on its channel.",
      "**An earlier message** is not replayed when a listener is added later.",
      "**Preload setup** runs for each new page load.",
      "**The registered listener** can handle later messages during that page's lifetime.",
      "**A page reload** creates a fresh preload context.",
      "**Top-level registration** installs the listener before normal page scripts run.",
      "**did-finish-load** lets this startup experiment wait for the loaded page.",
      {
        text: "**Add this handler** before the existing loadURL or loadFile call.",
        block: {
          type: "command", label: "Inside createWindow",
          command: "mainWindow.webContents.once('did-finish-load', () => {\n  void chooseAndOpenFile(mainWindow);\n});",
        },
      },
      "**Remove the old chooseAndOpenFile call** from the ready-to-show handler.",
      "**The ready-to-show handler** can keep showing the window.",
      "**One startup trigger** prevents two dialogs from opening.",
    ],
  },
  {
    id: "display-the-markdown",
    heading: "Put the Markdown and preview in the DOM",
    paragraphs: [
      "**The course's Elements helper** groups DOM selectors behind getters.",
      "**Elements.MarkdownView** refers to the editor textarea.",
      "**A getter** can look up an element when it is needed.",
      "**querySelector** can perform the same lookup directly.",
      {
        text: "**This example** uses two explicit element IDs.",
        block: {
          type: "command", label: "Example HTML elements",
          command: '<textarea id="markdown" aria-label="Markdown source"></textarea>\n<div id="html" aria-label="Markdown preview"></div>',
        },
      },
      "**Your selectors** must match the elements in your app.",
      "**renderMarkdownToHTML** below represents the course's existing Markdown conversion helper.",
      "**Import that helper** from its module in your Firesale checkout.",
      "**The helper's contract** is Markdown text in and HTML text out.",
      "**The remark pipeline** controls how Markdown becomes HTML.",
      "**Sanitization** must be configured in that pipeline before inserting untrusted HTML.",
      "**These snippets** assume the helper returns sanitized HTML.",
      {
        text: "**Replace the logging listener** with this DOM update listener.",
        block: { type: "command", label: "src/preload.ts", command: displayFileCode },
      },
      "**The ipcRenderer import** stays at the top of preload.",
      "**The null check** handles missing elements.",
      "**textarea.value** displays the raw Markdown text.",
      "**innerHTML** displays the converted markup in the preview.",
      "**The file path** remains available for later document features.",
      "**The catch block** reports a conversion failure in DevTools.",
    ],
  },
  {
    id: "preserve-the-process-boundary",
    heading: "Keep Electron access in preload",
    paragraphs: [
      "**nodeIntegration: false** keeps Node.js out of the ordinary page context.",
      "**contextIsolation: true** keeps preload's globals separate from the page's globals.",
      "**A sandboxed preload** has a limited set of Electron APIs.",
      "**Full Node.js access** is not available in a sandboxed preload.",
      "**File reading** therefore stays in the main process.",
      "**Least privilege** gives each part only the access it needs.",
      "**The raw ipcRenderer object** should stay private to preload.",
      "**The IPC event object** should also stay private to preload.",
      "**A future contextBridge API** can expose a specific operation to page code.",
      "**This lesson's DOM updates** happen directly in preload.",
    ],
  },
  {
    id: "try-the-message-flow",
    heading: "Try the complete message flow",
    paragraphs: [
      "**Restart the Electron app** after editing the main and preload files.",
      "**Select a Markdown file** from the startup dialog.",
      "**Check DevTools** for the received content during the logging step.",
      "**Check the textarea** after replacing the logging listener.",
      "**Check the preview** for formatted headings or lists.",
      "**Cancel the dialog** to confirm that no file message is sent.",
      {
        text: "**A missing update** has several places to check.",
        bullets: [
          "**Window identity** must point to the intended recipient.",
          "**Channel spelling** must match on both sides.",
          "**Argument order** must include the event parameter first.",
          "**Preload configuration** must load the compiled preload file.",
          "**The listener** must exist before the message arrives.",
          "**DOM selectors** must match the loaded page.",
        ],
      },
      "**The startup dialog** is still the temporary trigger.",
      "**Renderer-to-main communication** will connect the Open File button later.",
    ],
  },
  {
    id: "remember",
    heading: "Remember the message contract",
    paragraphs: [
      "**webContents.send()** targets one window's renderer.",
      "**ipcRenderer.on()** receives messages in preload.",
      "**The event object** precedes the payload arguments.",
      "**The DOM** can be updated from the preload listener.",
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
      type: "flashcards", title: "Sending messages from main to renderer",
      cards: [
        {
          question: "In Electron, what method on the BrowserWindow instance is used to send messages from the main process to a specific renderer process?",
          answer: "- **browserWindow.webContents.send()** sends the message.\n- **The first argument** names the channel.\n- **Later arguments** carry the data.",
          code: "browserWindow.webContents.send('file-opened', content, filePath);",
          codeLabel: "Inside openFile",
        },
        {
          question: "When using ipcRenderer.on() to listen for messages in Electron's preload script, what is always passed as the first argument to the callback function?",
          answer: "- **The IPC event object** is always first.\n- **The payload arguments** follow in their original order.",
          code: "ipcRenderer.on('file-opened', (_event, content, filePath) => {\n  console.log(content, filePath);\n});",
          codeLabel: "src/preload.ts",
        },
        {
          question: "In Electron, which module must be imported in the preload script to receive messages from the main process?",
          answer: "- **ipcRenderer** is imported from electron.\n- **Its on() method** registers a channel listener.",
          code: "import { ipcRenderer } from 'electron';",
          codeLabel: "src/preload.ts",
        },
        {
          question: "Why is the preload script the only place in the renderer process that has access to Electron APIs like ipcRenderer by default?",
          answer: "- **Preload** has limited privileged API access.\n- **The page context** stays isolated from those APIs.\n- **The DOM** remains accessible to preload.\n- **Least privilege** limits the page's capabilities.\n- **Full Node.js access** is absent in a sandboxed preload.",
        },
        {
          question: "What is the purpose of passing a BrowserWindow instance to a file-opening function in Electron?",
          answer: "- **The instance** identifies the intended window.\n- **Its webContents** receives the file message.\n- **Multiple windows** can receive their own documents.",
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
      type: "quiz-mode", title: "Sending messages from main to renderer",
      questions: [
        {
          question: "In Electron, which module is used in the preload script to listen for messages sent from the main process?",
          answers: [
            { text: "ipcRenderer", correct: true, explanation: "- **ipcRenderer.on()** registers the receiving listener." },
            { text: "contextBridge", correct: false, explanation: "- **contextBridge** exposes selected APIs to the page context." },
            { text: "ipcMain", correct: false, explanation: "- **ipcMain** handles incoming IPC in the main process." },
            { text: "webContents", correct: false, explanation: "- **webContents.send()** sends this message from the main process." },
          ],
        },
        {
          question: "What is the first argument passed to an ipcRenderer.on() callback function when receiving a message?",
          answers: [
            { text: "The channel name as a string", correct: false, explanation: "- **The channel name** is supplied when registering the listener." },
            { text: "The sender's BrowserWindow instance", correct: false, explanation: "- **The BrowserWindow instance** is not passed to this callback." },
            { text: "The event object", correct: true, explanation: "- **Electron** inserts the IPC event before the payload." },
            { text: "The content data being transmitted", correct: false, explanation: "- **The first payload value** follows the event object." },
          ],
        },
        {
          question: "When using browserWindow.webContents.send() to send a message to a renderer process, what determines which renderer receives the message?",
          answers: [
            { text: "The first renderer process created", correct: false, explanation: "- **Creation order** does not select the recipient." },
            { text: "All renderer processes receive the message by default", correct: false, explanation: "- **This call** targets one window's webContents." },
            { text: "The channel name specifies the target", correct: false, explanation: "- **The channel** identifies the message type." },
            { text: "The specific browserWindow instance whose webContents property is used", correct: true, explanation: "- **The selected instance** determines the receiving window." },
          ],
        },
        {
          question: "The sender uses 'file-opened' but the listener uses 'fileOpened'. What happens?",
          answers: [
            { text: "Electron automatically matches the names", correct: false, explanation: "- **Channel names** are matched exactly." },
            { text: "That listener does not receive the message", correct: true, explanation: "- **Different strings** identify different channels." },
            { text: "The message goes to every window", correct: false, explanation: "- **A spelling mismatch** does not create a broadcast." },
            { text: "TypeScript always catches the mismatch", correct: false, explanation: "- **Ordinary string channels** do not enforce a shared message contract." },
          ],
        },
        {
          question: "How should the listener put the received Markdown source into a textarea?",
          answers: [
            { text: "Assign content to the textarea's value", correct: true, explanation: "- **value** holds the textarea's current text." },
            { text: "Assign the IPC event to innerHTML", correct: false, explanation: "- **The IPC event** is not the document text." },
            { text: "Call readFile in the ordinary page script", correct: false, explanation: "- **The file contents** have already arrived through IPC." },
            { text: "Use the channel name as the textarea value", correct: false, explanation: "- **The channel name** labels the message." },
          ],
        },
        {
          question: "Which setup preserves the process boundary used in this lesson?",
          answers: [
            { text: "Expose the entire ipcRenderer object to page scripts", correct: false, explanation: "- **Raw IPC access** gives the page unnecessary capabilities." },
            { text: "Pass the IPC event object to arbitrary page callbacks", correct: false, explanation: "- **The event object** can expose privileged Electron APIs." },
            { text: "Keep ipcRenderer in preload with context isolation enabled", correct: true, explanation: "- **The isolated preload** owns the privileged listener." },
            { text: "Enable full Node.js access in the page to update the DOM", correct: false, explanation: "- **DOM updates** do not require full Node.js access." },
          ],
        },
        {
          question: "Why register the preload listener before sending the file-opened message?",
          answers: [
            { text: "To make readFile return synchronously", correct: false, explanation: "- **Listener registration** does not change file reading." },
            { text: "To receive the message while the listener is active", correct: true, explanation: "- **Earlier messages** are not replayed to a newly added listener." },
            { text: "To change the channel into a file path", correct: false, explanation: "- **The channel** remains a message label." },
            { text: "To create another main process", correct: false, explanation: "- **Registering a listener** does not create a process." },
          ],
        },
      ],
    }],
  },
];
