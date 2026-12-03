import type { ArticleSection } from "@/lib/articles";

export const javascriptAsyncEventLoopSections: ArticleSection[] = [
  {
    id: "sync-review",
    heading: "Synchronous Execution Review",
    paragraphs: [
      "**Synchronous code** runs each instruction before moving to the next.",
      "**The call stack** tracks the functions that are currently running.",
      "**A nested call** must return before its caller can use the result.",
      "**printLabel** stays on the stack while label supplies its return value.",
      "**The packed message** waits until the whole printLabel call returns.",
      "**The top stack entry** identifies the call currently running on this thread.",
      "**Returning** removes that entry before the caller continues.",
    ],
    code: `function label() { return "mint"; }
function printLabel() { console.log(label()); } // mint
printLabel();
console.log("packed"); // packed`,
    blocks: [{
      type: "flashcards",
      title: "Synchronous Execution Review",
      cards: [
        { question: "Where does printLabel wait for its text?", answer: "It waits at the call to label inside the console.log expression." },
        { question: "Which call leaves the stack first?", answer: "The nested call to label finishes before printLabel can finish." },
        { question: "When can the script print packed?", answer: "After printLabel returns control to the script." },
        { question: "What does the top of the stack show while label is computing its return value?", answer: "The running label call." },
        { question: "How many calls can actively execute at once on one JavaScript thread?", answer: "One. Other frames on that thread's stack are waiting." },
        { question: "What sits below nested calls made by a running top-level script?", answer: "The script's execution context stays underneath its calls until the script finishes." },
        { question: "In label(\"mint\"), how does the argument differ from a parameter named flavor?", answer: "\"mint\" is the supplied value. flavor is the local name that receives it." },
      ],
    }],
  },
  {
    id: "async-overview",
    heading: "Asynchronous Code Overview",
    paragraphs: [
      "**Asynchronous work** lets the script continue while it waits for a result.",
      "**A callback** is a function you give to other code to call.",
      "**setTimeout** asks the browser to call a function after a delay.",
      "**Registration** schedules the callback without running its body.",
      "**ring without parentheses** gives the timer a function to call later.",
      "**A zero delay** still leaves the current script free to print timer set first.",
      "**The host environment** provides services such as timers to the JavaScript engine.",
      "**Node.js** is another host that can handle I/O while JavaScript continues.",
    ],
    code: `function ring() { console.log("bell"); } // bell (last)
setTimeout(ring, 0);
console.log("timer set"); // timer set`,
    blocks: [{
      type: "flashcards",
      title: "Asynchronous Code Overview",
      cards: [
        { question: "Why does timer set print before bell?", answer: "The script finishes its synchronous work before the timer callback runs." },
        { question: "What are you passing when you write setTimeout(ring, 0)?", answer: "The ring function itself." },
        { question: "What would ring() do in that same argument position?", answer: "It would call ring immediately and pass along its return value." },
        { question: "How can one JavaScript thread handle a request without waiting for every byte?", answer: "The host tracks the I/O and arranges for JavaScript to handle its completion." },
        { question: "Why can a long synchronous calculation make a page ignore clicks for a while?", answer: "The main thread runs one task at a time, so click handlers must wait." },
        { question: "Once a browser finishes background work, what schedules its callback on the main thread?", answer: "The host queues the work, and the event loop gives it a turn." },
      ],
    }],
  },
  {
    id: "browser-apis",
    heading: "JavaScript vs. Browser APIs",
    paragraphs: [
      "**The JavaScript engine** runs the instructions in the script.",
      "**A browser API** gives the script access to a browser service.",
      "**The timer service** tracks elapsed time outside the callback.",
      "**The network service** handles requests started through fetch.",
      "**The timer handle** identifies a particular scheduled callback.",
      "**clearTimeout(handle)** cancels that timer before the browser dispatches it.",
      "**The second timer** prints the value that the cancelled callback would have changed.",
      "**The DOM** is the browser's object representation of the page.",
      "**A timer handle** is the immediate result of registration.",
      "**The callback's return value** cannot travel back through the earlier setTimeout call.",
    ],
    code: `let message = "still here";
const handle = setTimeout(() => { message = "gone"; }, 0);
clearTimeout(handle);
setTimeout(() => console.log(message), 0); // still here`,
    blocks: [{
      type: "flashcards",
      title: "JavaScript vs. Browser APIs",
      cards: [
        { question: "Who tracks the delay while the main thread runs other code?", answer: "The browser's timer service tracks it." },
        { question: "Where does the timer callback execute on this page?", answer: "The engine runs it on the page's main thread." },
        { question: "Which browser API would you use to request a menu from a server?", answer: "Use fetch." },
        { question: "Does setTimeout return the value eventually produced by its callback?", answer: "It returns a timer handle as soon as the timer is scheduled." },
        { question: "What does the browser receive from setTimeout(ring, 250)?", answer: "The ring function and a minimum delay of 250 milliseconds." },
        { question: "If a timer is started before a synchronous log, which can print first?", answer: "The synchronous log runs first. The browser queues the timer callback for a later task." },
        { question: "Where do a web page's DOM, storage, and network APIs come from?", answer: "The browser exposes those services to JavaScript through host APIs." },
      ],
    }],
  },
  {
    id: "callback-queue",
    heading: "Callback Queue",
    paragraphs: [
      "**A task** is a unit of work the browser can dispatch.",
      "**A ready timer** queues a task to call its function.",
      "**A queued task** waits for the current task to finish.",
      "**The requested delay** sets the earliest time a timer can become ready.",
      "**The callback** captures the statusText variable when the script registers it.",
      "**The assignment** changes that variable before the queued callback can read it.",
    ],
    code: `let statusText = "packing";
setTimeout(() => console.log(statusText), 0); // sealed
statusText = "sealed";`,
    blocks: [{
      type: "flashcards",
      title: "Callback Queue",
      cards: [
        { question: "What is waiting in the queue after a timer becomes ready?", answer: "A task that will invoke the registered callback." },
        { question: "Why does the callback see sealed?", answer: "It reads the variable after the script changes it." },
        { question: "Can a ready timer interrupt a long synchronous loop?", answer: "The timer task has to wait for the running task to finish." },
        { question: "What happens between registering a zero-delay timer and running its callback?", answer: "The browser tracks the timer, queues a task when ready, then dispatches its callback on a later turn." },
        { question: "Can a timer run between two top-level statements just because no nested function is active?", answer: "No. The top-level script is still executing its current task." },
      ],
    }],
  },
  {
    id: "event-loop",
    heading: "Event Loop",
    paragraphs: [
      "**The event loop** selects a runnable task for the browser to perform.",
      "**Run to completion** lets the current JavaScript call finish before another task starts.",
      "**Rendering** can take place between tasks when the browser has a rendering opportunity.",
      "**Long tasks** delay the browser's response to clicks.",
      "**While pack runs** the ready timer must wait.",
      "**Returning to the caller** lets the script print its final line.",
      "**A later task** runs the timer callback after the script finishes.",
    ],
    code: `function pack() {
  setTimeout(() => console.log("collect parcel"), 0); // collect parcel (last)
  console.log("seal box"); // seal box
}
pack();
console.log("print label"); // print label`,
    blocks: [{
      type: "flashcards",
      title: "Event Loop",
      cards: [
        { question: "A click arrives while a calculation is running. When can its handler start?", answer: "Once the browser can dispatch the click task after the current work finishes." },
        { question: "Does finishing a task guarantee that the browser paints?", answer: "The browser can wait for a rendering opportunity." },
        { question: "Why split a long calculation across tasks?", answer: "The browser gets opportunities to handle input between the pieces." },
        { question: "What does the event loop do with a ready task?", answer: "It selects runnable work for a turn once the current task and its microtask checkpoint have finished." },
        { question: "Why does the course call setTimeout a facade for a browser feature?", answer: "It gives JavaScript a function for registering work with the browser's timer service." },
      ],
    }],
  },
  {
    id: "promise-states",
    heading: "Promises Overview",
    paragraphs: [
      "**A promise** represents the eventual outcome of an operation.",
      "**Pending** means the outcome is still undecided.",
      "**Fulfillment** records a successful result.",
      "**Rejection** records a failure reason.",
      "**Settlement** fixes the promise's outcome.",
      "**The executor** is the function passed to new Promise.",
      "**Creating the promise** calls its executor immediately.",
      "**reject** fixes the failure reason in this example.",
      "**The catch handler** receives that reason after the current script finishes.",
      "**Nested callbacks** can bury each dependent step inside the preceding handler.",
      "**A promise-returning API** gives the caller an object it can pass to other code.",
      "**A then chain** lets each handler return the input for the next step.",
    ],
    code: `const receipt = new Promise((resolve, reject) => {
  console.log("check stock"); // check stock
  reject(new Error("sold out"));
});
receipt.catch(error => console.log(error.message)); // sold out (last)
console.log("leave counter"); // leave counter`,
    blocks: [{
      type: "flashcards",
      title: "Promises Overview",
      cards: [
        { question: "Can code hold a promise before a result exists?", answer: "Yes. A pending promise represents the unfinished operation." },
        { question: "Which state carries a failure reason?", answer: "The rejected state." },
        { question: "Can a fulfilled promise later become rejected?", answer: "Its outcome is fixed once it settles." },
        { question: "What can a caller pass around before a network result exists?", answer: "The promise returned by the request." },
        { question: "How did callback-based requests commonly deliver data before fetch?", answer: "An XMLHttpRequest event handler read the response when the browser signaled completion." },
        { question: "Why can a chain of dependent callbacks be hard to follow?", answer: "Each result arrives later inside its handler, so dependent steps often become nested." },
        { question: "What two things does fetch do at the boundary between JavaScript and the browser?", answer: "It starts a request through the browser and immediately returns a promise for its response." },
        { question: "Could a completion callback interrupt the script that registered it?", answer: "No. Its queued work waits for the running script to yield." },
      ],
    }],
  },
  {
    id: "fetch",
    heading: "Promises and the Fetch API",
    paragraphs: [
      "**fetch** returns a promise as soon as it starts a request.",
      "**A Response** becomes available once the response headers arrive.",
      "**response.ok** tells you whether the HTTP status indicates success.",
      "**response.text()** returns a promise for the body text.",
      "**The data URL** supplies the example's menu without contacting a server.",
      "**The first then** takes the Response as its input.",
      "**Returning the body promise** delays the next handler until the text is available.",
      "**A network failure** rejects the fetch promise before a Response is available.",
      "**The promise result** is stored internally when the promise settles.",
      "**A fulfillment handler** receives that stored result as its argument.",
      "**An HTTP fetch** sends a GET request by default.",
      "**response.json()** returns a promise for the parsed body.",
    ],
    code: `fetch("data:text/plain,mint%20tea")
  .then(response => response.text())
  .then(menu => console.log(menu)); // mint tea`,
    blocks: [{
      type: "flashcards",
      title: "Promises and the Fetch API",
      cards: [
        { question: "What value does the first handler receive?", answer: "A Response object." },
        { question: "Why does the example return response.text()?", answer: "It lets the next handler wait for the body text." },
        { question: "Will fetch reject just because a server returns a missing-page response?", answer: "An HTTP error can still fulfill fetch. Check the response status." },
        { question: "Would reading request.result give you the Response from a fetch promise?", answer: "No. Register a fulfillment handler or await the promise to receive the Response." },
        { question: "Which step turns a JSON response body into JavaScript data?", answer: "Call response.json() and use the fulfilled value." },
        { question: "What does fetch(url) return while its default GET request is still in progress?", answer: "A promise for the Response." },
        { question: "What does request.then(show) arrange when request later fulfills?", answer: "It registers show. Fulfillment queues a microtask that calls show with the Response." },
      ],
    }],
  },
  {
    id: "deferred-handlers",
    heading: "Deferred Promise Functionality",
    paragraphs: [
      "**then** registers a function to run when a promise fulfills.",
      "**A pending promise** keeps its handlers until its outcome is known.",
      "**Returning a value** passes it to the next fulfillment handler.",
      "**Throwing an error** rejects the promise returned by then.",
      "**catch** handles a rejection that reaches its place in the chain.",
      "**Promise.resolve(\"mint\")** supplies a fulfilled starting promise.",
      "**The first handler** changes the next promise's value to uppercase.",
      "**The synchronous log** runs before either handler.",
      { text: "**Returning uppercase text** supplies the value for the next fulfillment handler.", code: `Promise.resolve("mint")
  .then(name => name.toUpperCase())
  .then(name => console.log(name)); // MINT
console.log("order saved"); // order saved (first)` },
      { text: "**A rejection** skips fulfillment handlers until a catch handles the error.", code: `Promise.resolve("mint")
  .then(() => { throw new Error("empty shelf"); })
  .then(() => console.log("packed")) // skipped
  .catch(error => {
    console.log(error.message); // empty shelf
    return "order cancelled";
  })
  .then(status => console.log(status)); // order cancelled` },
      "**The outstanding fetch** keeps a way to settle its promise.",
      "**A registered handler** can run even when the caller saves no variable for the promise.",
      "**Fulfillment reactions** record which handlers should receive a successful result.",
      "**Rejection reactions** record how failure should propagate.",
      "**A settled promise** keeps its outcome available to handlers that attach later.",
    ],
    blocks: [{
      type: "flashcards",
      title: "Deferred Promise Functionality",
      cards: [
        { question: "What makes MINT available to the last handler?", answer: "The preceding handler returns the uppercase string." },
        { question: "Does attaching then to an already fulfilled promise run the handler inline?", answer: "The handler still runs later as a microtask." },
        { question: "Where does an error thrown inside a then handler go?", answer: "It rejects the new promise returned by then." },
        { question: "If the function that started fetch returns, what lets a previously registered handler still run?", answer: "The outstanding operation can settle the promise and schedule its registered reaction." },
        { question: "Why can a handler attached after settlement still receive the value?", answer: "The promise retains its outcome and schedules a reaction for the new handler." },
        { question: "What connects an in-flight fetch to the promise already returned to the caller?", answer: "The host retains a way to settle that same promise when the request succeeds or fails." },
        { question: "How does the first fulfillment handler get the response without reading a result property?", answer: "The promise reaction passes the Response as the handler's argument." },
      ],
    }],
  },
  {
    id: "timer-and-fetch",
    heading: "setTimeout & fetch Execution",
    paragraphs: [
      "**A timer** becomes ready after its delay expires.",
      "**A request** becomes ready when its response arrives.",
      "**Registration order** alone cannot predict which callback runs first.",
      "**This example** starts the timer inside the response handler to guarantee their order.",
      "**requested** prints as soon as the current script reaches its final line.",
      "**An independent timer** can run while a response is still pending.",
      "**Work already on the stack** delays both timer callbacks and promise handlers.",
      "**A ready fulfillment reaction** runs at the checkpoint before the next timer task.",
      "**A still-pending fetch** has no fulfillment reaction ready to run at that checkpoint.",
    ],
    code: `fetch("data:text/plain,ready").then(() => {
  console.log("response"); // response
  setTimeout(() => console.log("timer"), 0); // timer
});
console.log("requested"); // requested (first)`,
    blocks: [{
      type: "flashcards",
      title: "setTimeout & fetch Execution",
      cards: [
        { question: "Why must response print before timer here?", answer: "The response handler creates the timer after printing response." },
        { question: "What changes if the timer is scheduled alongside fetch?", answer: "It can run before the response arrives." },
        { question: "Does starting the request block the requested message?", answer: "The script can print requested while the fetch is pending." },
        { question: "A timer is ready when the script ends. Must it wait for a pending fetch to finish?", answer: "No. The browser drains ready microtasks, then it can run the timer while the request is pending." },
        { question: "What request does fetch(url) start before giving the caller a promise?", answer: "An HTTP GET to the supplied URL by default." },
        { question: "Where does a ready zero-delay timer wait while the request setup code is still running?", answer: "Its callback is scheduled as a task for a later event-loop turn." },
      ],
    }],
  },
  {
    id: "microtask-queue",
    heading: "Microtask Queue",
    paragraphs: [
      "**A microtask** is work the browser drains at a microtask checkpoint.",
      "**A settled promise** queues a microtask for each matching registered handler.",
      "**A checkpoint** drains ready microtasks before the next task starts.",
      "**Predict** the output order before pressing Run.",
      "**The timer** waits in a different queue from the promise handler.",
      "**The script message** prints while the current task still owns the stack.",
      "**The promise message** prints at the checkpoint after that script.",
    ],
    code: `setTimeout(() => console.log("timer"), 0); // timer (last)
Promise.resolve().then(() => console.log("promise")); // promise
console.log("script"); // script (first)`,
    blocks: [{
      type: "flashcards",
      title: "Microtask Queue",
      cards: [
        { question: "Which message comes from the current script?", answer: "The script message prints synchronously." },
        { question: "Why does promise print before timer?", answer: "The fulfilled promise's handler runs at the checkpoint before the timer task." },
        { question: "Would a still-pending promise have a ready fulfillment microtask?", answer: "Its fulfillment handler is queued only once the promise fulfills." },
        { question: "Where does a ready promise handler wait compared with a ready timer callback?", answer: "The promise handler waits in the microtask queue. The timer callback runs as a task after the checkpoint." },
      ],
    }],
  },
  {
    id: "microtask-questions",
    heading: "Microtask Queue Q&A",
    paragraphs: [
      "**queueMicrotask** adds a function to the microtask queue.",
      "**A nested microtask** joins the end of the current queue.",
      "**The checkpoint** continues until no microtasks remain.",
      "**Repeatedly adding microtasks** can delay timers and rendering.",
      "**The initial queue** contains read followed by reply.",
      "**Scheduling archive inside read** puts archive behind reply.",
      "**The next task** can start after archive finishes.",
      "**AbortSignal.timeout** creates a signal that aborts after the specified active time in milliseconds.",
      "**The signal option** connects that deadline to a fetch request.",
      "**An expired deadline** rejects an unfinished fetch with a TimeoutError.",
      "**The abort event below** starts the example request with an already-expired signal.",
      { text: "**Waiting for the deadline first** makes the error reproducible without a slow server.", code: `const signal = AbortSignal.timeout(10);
signal.addEventListener("abort", () => {
  fetch("data:text/plain,menu", { signal })
    .catch(error => console.log(error.name)); // TimeoutError
});` },
      "**signal.aborted** becomes true when the deadline expires.",
      "**signal.reason** holds the reason for cancellation.",
      { text: "**Pass the signal when starting fetch** to give the request a deadline.", code: `const signal = AbortSignal.timeout(30000);
fetch("data:text/plain,menu", { signal })
  .then(response => response.text())
  .then(text => console.log(text)) // menu
  .catch(error => console.log(error.name));` },
    ],
    code: `queueMicrotask(() => {
  console.log("read"); // read
  queueMicrotask(() => console.log("archive")); // archive (last)
});
queueMicrotask(() => console.log("reply")); // reply`,
    blocks: [{
      type: "flashcards",
      title: "Microtask Queue Q&A",
      cards: [
        { question: "Why does reply run before archive?", answer: "Reply was already in the queue when read scheduled archive." },
        { question: "Does archive need a new timer task to run?", answer: "The current checkpoint includes newly queued microtasks." },
        { question: "What if each microtask keeps scheduling another?", answer: "The queue can keep the browser from reaching its next task." },
        { question: "Which path runs when a timeout signal aborts a fetch before a response arrives?", answer: "The rejection path receives the timeout reason." },
        { question: "If a fast response arrives and its body is read before the timeout, which handler receives the text?", answer: "The fulfillment handler receives the text." },
        { question: "Before a timeout signal fires, what do signal.aborted and signal.reason contain?", answer: "false and undefined, respectively." },
        { question: "How can a caller register a handler specifically for a rejected request?", answer: "Call request.catch(handleError). The handler receives the rejection reason." },
        { question: "If a fetch fulfills during a task, can its registered handler jump ahead of the code already running?", answer: "No. The handler runs as a microtask after the current work yields and before the next task." },
      ],
    }],
  },
  {
    id: "quick-check",
    heading: "Quick check",
    paragraphs: ["**Predict** what happens when a timer becomes ready during a microtask checkpoint."],
    blocks: [{ type: "quiz", question: "A microtask queues another microtask while a timer is ready. Which runs next?", answers: [
      { text: "The queued microtask.", correct: true, explanation: "The checkpoint drains the microtask queue before the browser selects another task." },
      { text: "The timer callback.", correct: false, explanation: "A ready timer still waits for the current checkpoint to finish." },
      { text: "Both callbacks together.", correct: false, explanation: "The page runs one callback at a time on its main thread." },
    ] }],
  },
  {
    id: "remember",
    heading: "Remember",
    paragraphs: [
      "**The stack** holds active JavaScript calls.",
      "**Browser APIs** can track work while the script continues.",
      "**Timer callbacks** run as tasks.",
      "**Promise handlers** run as microtasks.",
    ],
  },
];
