import type { ArticleSection } from "@/lib/articles";

export const javascriptClosureSections: ArticleSection[] = [
  {
    id: "closure-introduction", heading: "Closure",
    paragraphs: [
      "**Closure** is the combination of a function and its access to variables in the scope where it was created.",
      "**read** can look up the label in the scope around its definition.",
      "**Changing label** changes what the next read call sees.",
      "**A saved copy** of the original text would still say draft.",
      "**A higher-order function** can return a function for the caller to use later.",
    ],
    code: `let label = "draft";
const read = () => label;
console.log(read()); // draft
label = "ready";
console.log(read()); // ready`,
    blocks: [
      { type: "flashcards", title: "Closure", cards: [
        { question: "When does read gain access to label?", answer: "When the function is created in the scope containing label." },
        { question: "Why does the second call print ready?", answer: "Both calls read the current value of the same variable." },
        { question: "Does a function need to return another function to form a closure?", answer: "No. An inner function can already use its enclosing scope before the outer call ends." },
        { question: "What does a call's variable environment hold?", answer: "The bindings for that call, including its parameters and local variables." },
        { question: "What can happen to local data after a call returns?", answer: "Unreachable data can be collected. A closure can keep a binding reachable." },
        { question: "What does a once wrapper remember that a memoized function handles differently?", answer: "Once remembers whether an action ran. Memoization remembers results by input." },
        { question: "How can a callback still know the search term after the search function returns?", answer: "It closes over the term from that particular call." },
        { question: "What might a module, an iterator, and a partially applied function each keep in a closure?", answer: "Private state, a current position, and a preselected argument, respectively." },
      ] },
    ],
  },
  {
    id: "trace-the-code", heading: "Return a Function",
    paragraphs: [
      "**Each function call** creates a new execution context.",
      { text: "**Local memory** holds the parameters and local variables for that call.", bullets: [
        "**Variable environment** is another name for this store of variables.",
        "**State** means the data's current values.",
      ] },
      "**A finished call** leaves the call stack.",
      "**Unreachable local data** becomes eligible for automatic memory cleanup.",
      "**Closure** can keep captured variables accessible after the outer call finishes.",
      "**Later calls** can read or update those same captured variables.",
      "**This persistent data** can hold a cache of previous results.",
      "**The walkthrough** starts by returning a function from another function.",
    ],
    blocks: [
      { type: "execution-context-trace", example: "closure" },
      { type: "bullets", items: [
        { label: "createFunction()", text: "Returns the multiplyBy2 function from a single call." },
        { label: "generatedFunc", text: "Stores a reference to that returned function." },
        { label: "generatedFunc(3)", text: "Calls the saved multiplyBy2 function directly." },
        { label: "result", text: "Receives 6 from that call." },
        { label: "Calling generatedFunc()", text: "Does not call createFunction() again to find or call the inner function." },
      ] },
      { type: "details", title: "What happens when a function is returned from another function and assigned to a variable in JavaScript?", paragraphs: [
        "**The variable** stores a reference to the returned function.",
        "**The returned function** can be called directly without calling the outer function again.",
        "**The outer execution context** leaves the call stack when the outer function finishes.",
        "**The returned function** remains available in memory.",
      ] },
      { type: "details", title: "In the createFunction example above, what is stored in generatedFunc?", paragraphs: [
        "**generatedFunc** stores a reference to the multiplyBy2 function returned by createFunction().",
        "**generatedFunc()** calls that saved function directly.",
        "**createFunction()** does not need to run again for that call.",
      ] },
      { type: "details", title: "When generatedFunc(3) is called, does JavaScript go back to createFunction to execute the code?", paragraphs: [
        "**No**, JavaScript does not call createFunction() again.",
        "**The earlier createFunction() call** ran once to return the inner function.",
        "**generatedFunc** holds the returned function reference.",
        "**generatedFunc(3)** executes that saved function directly.",
      ] },
      { type: "details", title: "What is the purpose of using local memory inside a function's execution context?", paragraphs: [
        "**Local memory** stores variables and functions within that function's scope.",
        "**Local names** avoid adding those names to global memory.",
        "**Different functions** can reuse local variable names without overwriting global variables.",
        "**Each function** acts like a small program with its own local data.",
      ] },
      { type: "details", title: "What happens to a function's execution context and local memory after it finishes and returns a value?", paragraphs: [
        "**The execution context** is removed from the call stack.",
        "**Unreferenced local data** becomes eligible for memory cleanup.",
        "**The returned value** is passed back to the caller.",
        "**An assignment** stores that returned value in the specified variable.",
      ] },
      { type: "flashcards", title: "Return a Function", cards: [
        { question: "What would return multiplyBy2(3) give the caller?", answer: "The number 6. Parentheses call the function before the return." },
        { question: "Why can generatedFunc be called later?", answer: "It holds the returned function itself." },
        { question: "After saving a returned function as double, does double(4) rerun the factory?", answer: "No. It calls the saved function directly." },
        { question: "Why can two calls use the same parameter name without overwriting each other?", answer: "Each call has its own local bindings." },
        { question: "When a factory returns a function, what leaves the stack?", answer: "The factory's call frame leaves. The returned function can keep the bindings it uses." },
      ] },
    ],
  },
  {
    id: "call-inside-outer", heading: "Calling Function within Function",
    paragraphs: [
      "**outer()** creates counter with the value 0.",
      "**add1** is defined inside outer.",
      "**add1()** is also called inside outer in this example.",
      "**counter++** increases the existing counter by 1.",
      "**The lookup** checks add1's local memory before its surrounding scope.",
      "**The call stack** tracks which execution context is running.",
      "**The definition location** determines the surrounding scope used for variable lookup.",
    ],
    blocks: [
      { type: "execution-context-trace", example: "closure-inside" },
      { type: "details", title: "Run the inside-call example", paragraphs: [
        "**console.log** is added to expose counter after add1 finishes.",
        "**The printed 1** comes from outer's local memory.",
      ], code: "function outer() {\n  let counter = 0;\n  function add1() { counter++; }\n  add1();\n  console.log(counter); // 1\n}\nouter();" },
      { type: "flashcards", title: "Calling Function within Function", cards: [
        { question: "Where does the search for counter start?", answer: "Inside the running add1 call." },
        { question: "What if add1 declares its own let counter = 0?", answer: "That local name hides the outer counter during the call." },
        { question: "When inner() returns to outer(), which call is on top of the stack?", answer: "The inner frame has been popped, so outer resumes." },
        { question: "How could you tell whether a function reads from its caller or its defining scope?", answer: "Call it from a scope with a different value for the same name. It reads the binding from its defining scope." },
      ] },
    ],
  },
  {
    id: "call-after-return", heading: "Function Scope Backpack",
    paragraphs: [
      "**return add1** sends the function reference to global code.",
      "**newFunc** stores that returned function.",
      "**outer()** finishes before either newFunc call begins.",
      "**Closure** keeps add1's access to the original counter variable.",
      "**The first newFunc() call** changes counter from 0 to 1.",
      "**The second newFunc() call** changes the same counter from 1 to 2.",
      "**The live scope panel** stays visible after outer leaves the call stack.",
      "**add1** returns undefined because it has no return statement.",
      "**Backpack** is a nickname for the surrounding variables a function can still reach.",
    ],
    blocks: [
      { type: "execution-context-trace", example: "closure-returned" },
      { type: "details", title: "Why can't global code read counter?", paragraphs: [
        "**counter** belongs to the scope created by the outer call.",
        "**newFunc** can access counter through closure.",
        "**Global code** cannot read that local counter directly.",
        "**ReferenceError** is the intentional error at the end of this example.",
      ], code: "function outer() {\n  let counter = 0;\n  function add1() { counter++; }\n  return add1;\n}\nconst newFunc = outer();\nnewFunc();\nconsole.log(counter); // ReferenceError: counter is not defined" },
      { type: "flashcards", title: "Function Scope Backpack", cards: [
        { question: "What does the backpack represent?", answer: "The surrounding variables that the function can still access." },
        { question: "What survives between these calls?", answer: "The counter binding from the original outer call." },
        { question: "Does the factory stay on the stack while its returned counter is waiting to be called?", answer: "No. The counter retains access to its binding after the factory returns." },
        { question: "A returned function starts a local tally at zero but increments a captured count. What resets on each call?", answer: "The local tally resets. The captured count persists." },
        { question: "A closure increments a captured zero once per call. What is stored after two calls?", answer: "Two, in the same captured binding." },
      ] },
    ],
  },
  {
    id: "function-scope-questions", heading: "Function Scope Q&A",
    paragraphs: [
      "**A parameter** gives each call its own local name.",
      "**The caller** below supplies a second label called blue.",
      "**read** still looks up label where read was defined.",
      "**Moving the call** cannot change that lookup path.",
      "**Sibling calls** keep their local variables in separate scopes.",
      "**The nearest enclosing declaration** wins when several scopes define the same name.",
      "**Unused outer data** can be collected when nothing reachable needs it.",
      "**Returning a nested function** does not require the engine to preserve every local value.",
    ],
    code: `function makeReader(label) {
  return () => label;
}
function ask(read, label) {
  return read();
}
const read = makeReader("green");
console.log(ask(read, "blue")); // green`,
    blocks: [
      { type: "flashcards", title: "Function Scope Q&A", cards: [
        { question: "Which label would return label inside ask read?", answer: "It would read the blue argument passed to ask." },
        { question: "Can ask replace the captured label by declaring a variable with the same name?", answer: "Its declaration belongs to a different scope." },
        { question: "Can an inner function read a local variable declared only inside a sibling function?", answer: "No. The sibling's local scope is outside the lookup path." },
        { question: "If the outer call built a large array that no surviving code uses, must the closure keep it?", answer: "No. The engine may discard values that reachable code cannot observe." },
        { question: "Which outer bindings must remain available to a returned function?", answer: "Those its code can still read or change through lexical lookup." },
        { question: "If a closure returns ++count starting from zero, what do successive calls return?", answer: "One, then two. Each call has fresh locals but updates the same outer count." },
      ] },
    ],
  },
  {
    id: "closure-scope", heading: "Closure Scope",
    paragraphs: [
      "**A closure** can reach through more than one enclosing function.",
      "**prefix** belongs to the call that creates the label maker.",
      "**name** belongs to the later call that selects a shelf.",
      "**The innermost function** reads both names after both calls have returned.",
      "**A free variable** is a name a function uses without declaring it locally.",
      "**Closing over a name** connects that use to its surrounding binding.",
      "**The environment link** is internal to the function.",
      "**Lexical scope** is also called static scope because the nesting is visible in the source.",
      "**Dynamic scope** would use the caller's active scopes to look up a name.",
    ],
    code: `function makeLabel(prefix) {
  return function select(name) {
    return () => prefix + " " + name;
  };
}
const selectShelf = makeLabel("Shelf");
const readLabel = selectShelf("Mint");
console.log(readLabel()); // Shelf Mint`,
    blocks: [
      { type: "flashcards", title: "Closure Scope", cards: [
        { question: "Which call supplies Mint?", answer: "The selectShelf call creates the name binding." },
        { question: "What would selectShelf(\"Tea\")() return?", answer: "Shelf Tea. The prefix stays the same across both selections." },
        { question: "Could readLabel.prefix reveal the prefix captured by readLabel?", answer: "No. Property lookup on the function does not expose its enclosing scope." },
        { question: "Which kind of scope lets you find a variable's declaration by reading where a function was written?", answer: "Lexical scope." },
        { question: "What does scope tell you about a line of code?", answer: "Which names that line can access." },
        { question: "What does the lesson call the variable environment a function keeps access to?", answer: "Its closed-over variable environment, sometimes shortened to COVE." },
        { question: "Which internal link connects a function to its defining environment?", answer: "Modern ECMAScript calls it [[Environment]]. Older descriptions use [[Scope]]." },
        { question: "Where would dynamic scope look for a name missing from the current call?", answer: "It would search the caller's scopes. JavaScript follows the function's defining scopes." },
      ] },
    ],
  },
  {
    id: "multiple-closures", heading: "Multiple Closures",
    paragraphs: [
      "**Each makeTicket call** starts a fresh counter at zero.",
      "**alias** points to the same function as front.",
      "**Calling alias** advances the front counter a second time.",
      "**back** reads the counter from a separate makeTicket call.",
      "**Moving count outside the factory** makes every returned function reach the same binding.",
    ],
    code: `function makeTicket() {
  let count = 0;
  return () => ++count;
}
const front = makeTicket();
const alias = front;
const back = makeTicket();
console.log(front()); // 1
console.log(alias()); // 2
console.log(back()); // 1`,
    blocks: [
      { type: "flashcards", title: "Multiple Closures", cards: [
        { question: "What would front() return next?", answer: "It would return 3 because alias advanced the same counter." },
        { question: "What creates a fresh counter?", answer: "Calling makeTicket again creates a new count binding." },
        { question: "If both ticket counters read one global count, what will the second counter return after the first issues two tickets?", answer: "It will return 3 because all three calls advance the same binding." },
        { question: "Which binding wins if the same name exists locally, in a captured scope, and globally?", answer: "The local binding wins. Lookup works outward and stops at the first match." },
        { question: "How does each counter function stay connected to its own factory call?", answer: "Its internal [[Environment]] link points to the environment in which it was created." },
      ] },
    ],
  },
  {
    id: "multiple-closures-questions", heading: "Multiple Closures Q&A",
    paragraphs: [
      "**Sibling functions** from one call can share a captured variable.",
      "**deposit** writes the balance captured by both methods.",
      "**read** exposes that balance without giving callers direct access to the variable.",
      "**A second wallet** gets its own balance when makeWallet runs again.",
      "**Keeping wallet.read** would keep its captured balance reachable even after dropping wallet.",
      "**The balance** becomes eligible for cleanup once no reachable function needs it.",
      "**A long-lived callback** can keep a large captured object reachable after the application stops needing it.",
      "**The classic module pattern** calls a wrapper once to create private state for its exported methods.",
    ],
    code: `function makeWallet() {
  let balance = 0;
  return { deposit(amount) { balance += amount; }, read() { return balance; } };
}
const wallet = makeWallet();
const spare = makeWallet();
wallet.deposit(5);
console.log(wallet.read()); // 5
console.log(spare.read()); // 0`,
    blocks: [
      { type: "flashcards", title: "Multiple Closures Q&A", cards: [
        { question: "What would two deposits of 5 make wallet.read() return?", answer: "10. Both deposits update the same balance." },
        { question: "What would assigning wallet.balance = 20 change?", answer: "It would create a public property separate from the closed-over variable." },
        { question: "If you keep only a reference to wallet.read, can it still return the balance?", answer: "Yes. The saved function retains access to the balance." },
        { question: "Why might removing an obsolete event listener free memory?", answer: "The listener may be the last reachable function holding the captured data." },
        { question: "If two calls create two wallets, can depositing in one change the other's captured balance?", answer: "No. Each factory call creates its own balance." },
        { question: "Does a wallet keep the call frame from its last deposit?", answer: "No. The frame ends on return, but its captured balance remains reachable." },
      ] },
    ],
  },
  {
    id: "why-closure-matters", heading: "Closure Use Cases",
    paragraphs: [
      { text: "**once** keeps a flag recording whether the wrapped function has run.", bullets: [
        "**A setup function** can run only on the first call to its wrapper.",
      ] },
      { text: "**The sent flag** makes a second receipt request return early.", code: `function once(action) {
  let sent = false;
  return () => {
    if (sent) return;
    sent = true;
    action();
  };
}
const sendReceipt = once(() => console.log("receipt")); // receipt
for (let attempt = 0; attempt < 2; attempt++) sendReceipt();` },
      { text: "**Memoization** keeps a cache of results for earlier inputs.", bullets: [
        "**A Map** stores a calculated result under the input that produced it.",
      ] },
      { text: "**A cache hit** skips the calculation for a previously seen input.", code: `function makeSquare(cache) {
  return n => {
    if (cache.has(n)) return cache.get(n);
    console.log("calculating"); // calculating (only on the first call)
    cache.set(n, n * n);
    return cache.get(n);
  };
}
const square = makeSquare(new Map());
console.log(square(4), square(4)); // 16 16` },
      { text: "**The module pattern** exposes functions that access private variables.", bullets: [
        "**A private counter** can be updated through an exposed increment function.",
      ] },
      { text: "**An iterator** can keep its current list position in a closure.", bullets: [
        "**Each call** can return the next item without restarting at the beginning.",
      ] },
      { text: "**Partial application** saves some arguments before the remaining arguments are supplied.", bullets: [
        "**A multiply-by-two function** can capture 2 before receiving the number to multiply.",
      ] },
      { text: "**An asynchronous callback** can access captured variables after a network request finishes.", bullets: [
        "**A search page** can remember the search term while results load.",
        "**That callback** retains access to the search term when it displays the results.",
      ] },
      "**A generator function** creates an iterator that can pause at yield.",
      "**next()** resumes the generator from its last pause.",
      { text: "**The captured prefix** is available on both sides of the pause.", code: `function makeLabels(prefix) {
  return function* labels() {
    yield prefix + " draft";
    yield prefix + " final";
  };
}
const labels = makeLabels("Menu")();
console.log(labels.next().value); // Menu draft
console.log(labels.next().value); // Menu final
console.log(labels.next().done); // true` },
    ],
    blocks: [
      { type: "flashcards", title: "Closure Use Cases", cards: [
        { question: "Which value has to survive between calls to once's wrapper?", answer: "The flag recording whether the action has already run." },
        { question: "What extra information would a cache need for different search terms?", answer: "A stored result for each previously requested term." },
        { question: "What does the generator remember between next calls?", answer: "It remembers its suspended position and can still read the prefix from the enclosing call." },
        { question: "Why can an iterator return the next item without receiving an index each time?", answer: "Its next function can capture a position and advance it after each read." },
        { question: "How can a module let callers change a count without exposing the count itself?", answer: "Return a method that closes over the private count." },
        { question: "What work does a memoized function skip on a cache hit?", answer: "It returns the saved result instead of running the calculation again." },
      ] },
    ],
  },
  {
    id: "quick-check", heading: "Run it yourself",
    paragraphs: [
      "**Press Run** to see two calls update the same captured counter.",
      "**console.log** is added inside add1 to display each update.",
      "**Change counter's starting value** from 0 to 10.",
      "**Run again** to see the new sequence start at 11.",
      "**Reset** restores the original example.",
    ],
    code: "function outer() {\n  let counter = 0;\n  function add1() {\n    counter++;\n    console.log(counter); // 1, then 2\n  }\n  return add1;\n}\nconst newFunc = outer();\nnewFunc();\nnewFunc();",
    blocks: [{ type: "quiz", question: "Where does newFunc find counter after outer() returns?", answers: [
      { text: "In the captured scope where add1 was defined.", correct: true, explanation: "Closure keeps access to the original counter variable." },
      { text: "In add1's new local memory.", correct: false, explanation: "add1 declares no local counter variable." },
      { text: "In global memory.", correct: false, explanation: "Returning add1 does not turn counter into a global variable." },
      { text: "In an outer() call still on the stack.", correct: false, explanation: "outer() has already finished and left the call stack." },
    ] }],
  },
  {
    id: "review-questions", heading: "Review questions",
    paragraphs: [],
    blocks: [
      { type: "details", title: "What happens to a function's local memory (variable environment) when the function finishes executing?", paragraphs: [
        "**Unreferenced local memory** can be cleaned up after the function finishes.",
        "**The return value** is passed back to the caller.",
        "**Each new call** creates a new execution context.",
        "**Fresh local memory** starts without the previous call's local values.",
      ] },
      { type: "details", title: "What are two practical utility functions that are enabled by closure?", paragraphs: [
        "**once** limits the wrapped function to one execution.",
        "**memoize** saves the results of expensive calculations.",
        "**Repeated inputs** reuse the saved result instead of repeating the calculation.",
      ] },
      { type: "details", title: "How does closure relate to asynchronous callbacks in JavaScript?", paragraphs: [
        "**Closure** preserves a callback's access to surrounding data when it runs later.",
        "**Fetching a list of videos** is an example of a network request.",
        "**The callback** can access the data it needs when the request finishes.",
      ] },
      { type: "details", title: "What is the variable environment (or state) in a function execution context?", paragraphs: [
        "**The variable environment** is the live store of local data during a function call.",
        "**This store** holds the variables available within that execution context.",
        "**State** refers to the data's current values.",
      ] },
      { type: "details", title: "What design patterns and features in JavaScript depend on closure?", paragraphs: [
        "**Module-related examples** include the module pattern and JavaScript's built-in modules.",
        "**Iterators** can use closure to return successive items from an array.",
        "**Partial application** uses closure in functional programming.",
        "**Asynchronous callbacks** use closure to keep access to surrounding data.",
      ] },
    ],
  },
  {
    id: "take-it-with-you", heading: "Remember",
    paragraphs: [
      "**Closure** preserves a function's access to its surrounding variables.",
      "**Captured variables** can outlive the outer function's call.",
      "**Repeated inner calls** can update the same captured data.",
      "**The definition location** determines the surrounding scope used for variable lookup.",
    ],
  },
];
