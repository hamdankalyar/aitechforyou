// Run: node topics/javascript/scripts/check-javascript-articles.mjs [local base URL]
import assert from "node:assert/strict";
import { createContext, runInContext } from "node:vm";
import { variablesExamples } from "../content/javascript-variables-lab.ts";
import { javascriptIntroductionSections } from "../content/javascript-introduction-article.ts";
import { javascriptConsoleLogSections } from "../content/javascript-console-log-article.ts";
import { javascriptDeclarationsSections } from "../content/javascript-declarations-article.ts";
import { javascriptPrimitivesSections } from "../content/javascript-primitives-article.ts";
import { javascriptStringsSections } from "../content/javascript-strings-article.ts";
import { javascriptSymbolSections } from "../content/javascript-symbol-article.ts";
import { javascriptOperatorPrecedenceSections } from "../content/javascript-operator-precedence-article.ts";
import { javascriptEqualityOperatorsSections } from "../content/javascript-equality-operators-article.ts";
import { javascriptConditionsTernarySections } from "../content/javascript-conditions-ternary-article.ts";
import { javascriptObjectsSections } from "../content/javascript-objects-article.ts";
import { javascriptArraysSections } from "../content/javascript-arrays-article.ts";
import { javascriptImmutableMutableSections } from "../content/javascript-immutable-vs-mutable-article.ts";
import { javascriptFunctionsSections } from "../content/javascript-functions-article.ts";
import { javascriptPrinciplesSections } from "../content/javascript-principles-article.ts";
import { javascriptGeneralizingFunctionsSections } from "../content/javascript-generalizing-functions-article.ts";
import { javascriptClassesPrototypesSections } from "../content/javascript-classes-prototypes-article.ts";
import { javascriptAsyncEventLoopSections } from "../content/javascript-asynchronous-event-loop-article.ts";
import { javascriptTypeCoercionSections } from "../content/javascript-type-coercion-metaprogramming-article.ts";
import { javascriptClosureSections } from "../content/javascript-closure-article.ts";
import { closureSource, closureSteps } from "../content/javascript-closure-trace.ts";
import { counterInsideSource, counterInsideSteps, counterReturnedSource, counterReturnedSteps } from "../content/javascript-closure-counter-trace.ts";
import { callStackSteps, principlesSource, principlesSteps } from "../content/javascript-principles-trace.ts";
import { callbackArraySource, callbackArraySteps } from "../content/javascript-callback-array-trace.ts";
import { copyArraySource, copyArraySteps } from "../content/javascript-copy-array-trace.ts";
import { arrowMapSource, arrowMapSteps } from "../content/javascript-arrow-map-trace.ts";
import { javascriptArrowFunctionsSections } from "../content/javascript-arrow-functions-article.ts";
import { javascriptScopeSections } from "../content/javascript-scope-article.ts";
import { javascriptEventsSections } from "../content/javascript-events-article.ts";
import { javascriptLoopsSections } from "../content/javascript-loops-article.ts";
import { javascriptLoopObjectsSections } from "../content/javascript-loop-objects-article.ts";
import { javascriptForInSections } from "../content/javascript-for-in-article.ts";
import { javascriptMapFilterReduceSections } from "../content/javascript-map-filter-reduce-article.ts";
import { javascriptSpreadRestSections } from "../content/javascript-spread-rest-article.ts";
import { javascriptDestructuringSections } from "../content/javascript-destructuring-article.ts";
import { javascriptAsynchronousSections } from "../content/javascript-asynchronous-article.ts";
import { javascriptEventLoopSections } from "../content/javascript-event-loop-article.ts";
import { javascriptErrorHandlingSections } from "../content/javascript-error-handling-article.ts";
import { javascriptModulesSections } from "../content/javascript-modules-article.ts";

const articles = {
  "javascript-introduction": javascriptIntroductionSections,
  "javascript-console-log": javascriptConsoleLogSections,
  "javascript-var-let-const": javascriptDeclarationsSections,
  "javascript-primitive-types": javascriptPrimitivesSections,
  "javascript-strings": javascriptStringsSections,
  "javascript-symbol": javascriptSymbolSections,
  "javascript-operator-precedence": javascriptOperatorPrecedenceSections,
  "javascript-equality-operators": javascriptEqualityOperatorsSections,
  "javascript-conditions-ternary": javascriptConditionsTernarySections,
  "javascript-objects": javascriptObjectsSections,
  "javascript-arrays": javascriptArraysSections,
  "javascript-immutable-vs-mutable": javascriptImmutableMutableSections,
  "javascript-functions": javascriptFunctionsSections,
  "javascript-arrow-functions": javascriptArrowFunctionsSections,
  "javascript-scope": javascriptScopeSections,
  "javascript-events": javascriptEventsSections,
  "javascript-loops": javascriptLoopsSections,
  "javascript-loop-objects": javascriptLoopObjectsSections,
  "javascript-for-in": javascriptForInSections,
  "javascript-map-filter-reduce": javascriptMapFilterReduceSections,
  "javascript-spread-rest": javascriptSpreadRestSections,
  "javascript-destructuring": javascriptDestructuringSections,
  "javascript-asynchronous": javascriptAsynchronousSections,
  "javascript-event-loop": javascriptEventLoopSections,
  "javascript-error-handling": javascriptErrorHandlingSections,
  "javascript-modules": javascriptModulesSections,
  "javascript-principles": javascriptPrinciplesSections,
  "javascript-generalizing-functions": javascriptGeneralizingFunctionsSections,
  "javascript-closure": javascriptClosureSections,
  "javascript-type-coercion-metaprogramming": javascriptTypeCoercionSections,
  "javascript-asynchronous-event-loop": javascriptAsyncEventLoopSections,
  "javascript-classes-prototypes": javascriptClassesPrototypesSections,
};
const allSections = Object.values(articles).flat();

// Execute only the trusted examples authored in this repository.
function execute(code) {
  const output = [];
  const context = createContext({ console: { log: (...values) => output.push(values.map(String).join(" ")) } });
  let error = null;
  try { runInContext(code, context, { timeout: 1000 }); } catch (caught) { error = caught.name; }
  return { context, output, error };
}
for (const states of Object.values(variablesExamples)) {
  for (const state of states) {
    const result = execute(state.code);
    assert.deepEqual(result.output, state.output, state.title);
    assert.equal(result.error, state.error, state.title);
    assert.equal(runInContext("viewerName", result.context), state.value, state.title);
    assert.equal(runInContext("typeof viewerName", result.context), "string");
  }
}
// Expected console output per article and section id. `error` names an intended thrown error.
const expected = {
  "javascript-classes-prototypes": {
    "prototype-chain": { output: ["green", "blue", "green"] },
    "object-oriented-javascript": { output: ["7"] },
    "create-objects": { output: ["Mira", "green", "undefined"] },
    "object-factory": { output: ["Go Zara", "false"] },
    "object-create": { output: ["5", "true"] },
    "own-properties": { output: ["true", "false", "true"] },
    "arrow-this": { examples: [{ output: ["Go Mira"] }, { output: ["Zara"] }, { output: ["true", "true"] }] },
    "new-keyword": { examples: [{ output: ["visitor", "true", "true"] }], output: ["Mira", "true"] },
    "refactor-user-creator": { output: ["5 4", "true"] },
    "class-keyword": { output: ["Go Zara", "false"] },
    "public-static": { output: ["5", "undefined"] },
    "public-instance": { examples: [{ output: ["waiting", "confirmed"] }], output: ["helper", "0"] },
    "private-instance": { output: ["1"] },
    "private-static": { examples: [{ output: ["full"] }], output: ["2"] },
  },
  "javascript-asynchronous-event-loop": {
    "promise-states": { output: ["check stock", "leave counter", "sold out"], browserOnly: true },
    "event-loop": { output: ["seal box", "print label", "collect parcel"], browserOnly: true },
    "browser-apis": { output: ["still here"], browserOnly: true },
    "sync-review": { output: ["mint", "packed"] },
    "async-overview": { output: ["timer set", "bell"], browserOnly: true },
    "callback-queue": { output: ["sealed"], browserOnly: true },
    "fetch": { output: ["mint tea"], browserOnly: true },
    "deferred-handlers": { examples: [{ output: ["order saved", "MINT"], browserOnly: true }, { output: ["empty shelf", "order cancelled"], browserOnly: true }] },
    "timer-and-fetch": { output: ["requested", "response", "timer"], browserOnly: true },
    "microtask-queue": { output: ["script", "promise", "timer"], browserOnly: true },
    "microtask-questions": { examples: [{ output: ["TimeoutError"], browserOnly: true }, { output: ["menu"], browserOnly: true }], output: ["read", "reply", "archive"], browserOnly: true },
  },
  "javascript-type-coercion-metaprogramming": {
    "form-input": { examples: [{ output: ["121", "13", "true"] }, { output: ["missing", "0", "invalid"] }] },
    "math-operators": { examples: [{ output: ["122", "14"] }], output: ["54", "234", "20", "24"] },
    "to-boolean": { examples: [{ output: ["true", "true", "false", "true"] }], output: ["true", "true", "false"] },
    "coercion-rules": { examples: [{ output: ["1", "0", "0", "NaN", "number"] }], output: ["false", "true", "true", "false"] },
    "stack-and-heap": { examples: [{ output: ["false", "false", "true"] }], output: ["3", "9"] },
    "date-objects": { examples: [{ output: ["East", "1000"] }], output: ["2000", "0"] },
    "to-primitive": { output: ["5", "5 seats"] },
    "implement-to-primitive": { examples: [{ output: ["false", "true"] }], output: ["5", "five credits", "7"] },
    "symbols": { examples: [{ output: ["fragile", "undefined"] }, { output: ["Park", "Museum"] }] },
  },
  "javascript-closure": {
    "why-closure-matters": { examples: [{ output: ["receipt"] }, { output: ["calculating", "16 16"] }, { output: ["Menu draft", "Menu final", "true"] }] },
    "multiple-closures-questions": { output: ["5", "0"] },
    "multiple-closures": { output: ["1", "2", "1"] },
    "closure-scope": { output: ["Shelf Mint"] },
    "function-scope-questions": { output: ["green"] },
    "closure-introduction": { output: ["draft", "ready"] },
    "quick-check": { output: ["1", "2"] },
  },
  "javascript-generalizing-functions": {
    "more-useful-array-methods": { output: ["1,2,1,2,2", "4", "2,2,2", "1,1"] },
    "more-array-methods": { output: ["1,3,6", "1,2,3 3,2,1 1,6,3 1,2,3"] },
    "first-class-functions": { examples: [{ output: ["6"] }, { output: ["6"] }, { output: ["6"] }] },
    "trace-the-callback": { output: ["2,4,6"] },
    "repeated-array-work": { examples: [{ output: ["2,4,6"] }, { output: ["0.5,1,1.5"] }, { output: ["4,5,6"] }] },
  },
  "javascript-modules": {
    "default-export": { examples: [{ output: ["5"], browserOnly: true }] },
    "named-exports": { examples: [{ output: ["5", "6"], browserOnly: true }] },
    "import-default": { examples: [{ output: ["5"], browserOnly: true }] },
    "import-named": { examples: [{ output: ["5"], browserOnly: true }] },
    "browser-modules": { output: ['<script type="module" src="./mathOperations.js"></script>'] },
    "quick-check": { output: ["20"], browserOnly: true },
  },
  "javascript-error-handling": {
    "try-and-catch": { examples: [{ output: ["Before the error", "Something went wrong"] }] },
    "throw-your-own-error": { examples: [{ output: ["You must be 18."] }] },
    "error-name-and-message": { examples: [{ output: ["TypeError", "Name must be text."] }] },
    "finally": { examples: [{ output: ["No connection", "Cleaning up."] }] },
    "quick-check": { output: ["Error", "Cannot divide by zero."] },
  },
  "javascript-destructuring": {
    "object-destructuring": { examples: [{ output: ["John", "30"] }] },
    "array-destructuring": { examples: [{ output: ["1", "2", "3"] }] },
    "matching-names": { examples: [{ output: ["true", "undefined"] }] },
    "separate-number": { examples: [{ output: ["true", "false"] }] },
    "skip-array-items": { examples: [{ output: ["Ginger"] }] },
    "collect-the-rest": { examples: [{ output: ["Sporty", "Scary,Ginger,Mel B"] }] },
    "quick-check": { output: ["Dune", "1965"] },
  },
  "javascript-asynchronous": {
    "synchronous-code": { examples: [{ output: ["This prints first", "This prints second"] }] },
    "promise-states": { examples: [{ output: ["true"] }] },
    "create-a-promise": { examples: [
      { output: ["Yes, found it"], browserOnly: true },
      { output: ["undefined"], browserOnly: true },
    ] },
    "then-and-catch": { examples: [{ output: ["Camera blocked."], browserOnly: true }] },
    "await": { output: ["200", "success", '["afghan","basset","blood","english","ibizan","plott","walker"]'], browserOnly: true },
    "quick-check": { output: ["Start", "JavaScript keeps going", "Done"], browserOnly: true },
  },
  "javascript-event-loop": {
    "read-the-output": { output: ["start", "end", "promise", "timeout"], browserOnly: true },
    "microtasks-can-delay-work": { output: ["task", "microtask 1", "microtask 2", "timer"], browserOnly: true },
    "quick-check": { output: ["A", "B", "C", "D"], browserOnly: true },
  },
  "javascript-spread-rest": {
    "what-spread-is": { examples: [{ output: ["1,2,3,4,5", "1,2,3,4,5"] }] }, // the runner prints [[1,2,3],4,5] for the second line
    "combine-arrays": { examples: [
      { output: ["square,wack,basic,dusty,sus", "square,wack,basic,dusty,sus"] },
      { output: ["square,wack", "square,wack,basic"] },
    ] },
    "spread-arguments": { examples: [{ output: ["HTML CSS JS React TypeScript Node", "HTML,CSS,JS,React,TypeScript,Node"] }] },
    "spread-objects": { examples: [{ output: ["[object Object]", "[object Object]", "[object Object]"] }] },
    "rest-parameter": { examples: [
      { output: ["6", "30"] },
      { output: ["Name: John", "Details: 30,New York"] },
    ] },
    "spread-vs-rest": { output: ["30"] },
    "quick-check": { output: ["1,2,3,4", "4"] },
  },
  "javascript-map-filter-reduce": {
    "map": { examples: [
      { output: ["Baby Spice,Ginger Spice,Scary Spice,Sporty Spice,Posh Spice"] },
      { output: ["21.98,49.98,15.98,29.98", "10.99,24.99,7.99,14.99"] },
    ] },
    "string-templates": { examples: [
      { output: ["string to insert a value into"] },
      { output: ["Baby Spice,Ginger Spice", "Baby Spice,Ginger Spice"] },
    ] },
    "filter": { examples: [ // the runner prints the objects as JSON
      { output: ["[object Object],[object Object]"] },
      { output: ["[object Object],[object Object]"] },
    ] },
    "reduce": { examples: [
      { output: ["168.96"] },
      { output: ["60"] },
      { output: ["[object Object]20", "30"] },
    ] },
    "how-reduce-works": { examples: [{ output: ["168.96"] }] },
    "chain": { examples: [{ output: ["Shirt,Hat", "38.98"] }] },
    "quick-check": { output: ["75,90,55", "150,180,110", "440"] },
  },
  "javascript-for-in": {
    "what-for-in-does": { output: ["name: Alice", "age: 25", "city: Wonderland"] },
    "inherited-properties": { examples: [
      { output: ["[object Object]", "working"] }, // the runner prints {"speed":100}
      { output: ["for in speed", "for in engine", "for of speed"] },
    ] },
    "which-loop": { output: ["1", "2"] },
    "quick-check": { output: ["rating", "title", "pages"] },
  },
  "javascript-loop-objects": {
    "objects-are-not-iterable": { examples: [
      { output: [], error: "TypeError" },
      { output: ["red", "orange", "yellow"] },
    ] },
    "object-keys": { output: ["speed,color"] },
    "object-values": { output: ["300,yellow"] },
    "object-entries": { output: ["speed,400,color,magenta"] },
    "loop-through-an-object": { output: ["price : 50", "color : beige", "material : cotton", "season : autumn"] },
    "quick-check": { output: ["brand: Dell", "ram: 16", "ssd: true"] },
  },
  "javascript-loops": {
    "what-a-loop-is": { output: [...Array.from({ length: 10 }, (_, rep) => `now doing rep ${rep}`), "do you even lift bro"] },
    "three-parts": { output: Array.from({ length: 11 }, (_, index) => String(index * 10)) },
    "while-loops": { examples: [
      { output: ["5"] },
      { output: ["try 0", "try 1", "try 2"] },
    ] },
    "for-of": { output: ["1", "2", "3", "1", "2", "3"] },
    "iterables": { examples: [
      { output: ["A", "L", "O", "H", "A"] },
      { output: ["string", "number", "string"] },
    ] },
    "foreach": { examples: [
      { output: ["as", "bs", "cs", "a,b,c"] },
      { output: ["Index 0: 1", "Index 1: 2", "Index 2: 3", "Index 3: 4"] },
      { output: ["x 0 x,y", "y 1 x,y"] }, // the runner prints ["x","y"]
    ] },
    "quick-check": { output: ["0 apple", "1 mango", "2 kiwi"] },
  },
  "javascript-events": {
    "add-event-listener": { output: [], browserOnly: true },
    "handler-function": { output: [], browserOnly: true },
    "event-object": { output: [], browserOnly: true },
    "other-events": { output: [], browserOnly: true },
    "quick-check": { output: [], browserOnly: true },
  },
  "javascript-scope": {
    "what-scope-is": { examples: [{ output: [], error: "ReferenceError" }] },
    "global-and-function-scope": { examples: [{ output: ["Inner planet: Mars", "Outer planet: Jupiter"] }] },
    "inside-sees-outside": { examples: [{ output: ["I live in global scope"], error: "ReferenceError" }] },
    "changing-outer-variables": { examples: [{ output: ["boxedIn"] }] },
    "block-scope": { examples: [{ output: ["block only"], error: "ReferenceError" }] },
    "var-scope": { examples: [
      { output: ["block ignored"] },
      { output: [], error: "ReferenceError" },
    ] },
    "quick-check": { output: ["Inside: 20", "Outside: 20"] },
  },
  "javascript-arrow-functions": {
    "what-an-arrow-function-is": { examples: [{ output: ["5"] }, { output: ["5"] }] },
    "one-parameter": { examples: [{ output: ["25"] }, { output: ["Hello!"] }] },
    "multiple-parameters": { examples: [
      { output: ["Ada Lovelace"] },
      { output: [], error: "SyntaxError" },
    ] },
    "block-body": { examples: [{ output: ["The sum is 5", "5"] }, { output: ["undefined"] }] },
    "quick-check": { output: ["5", "hello there", "true"] },
  },
  "javascript-functions": {
    "declare-and-call": { examples: [{ output: ["Hello!"] }] },
    "parameters-and-arguments": { examples: [{ output: ["5", "NaN", "5"] }] },
    "parameter-names": { examples: [
      { output: ["8"], error: "ReferenceError" },
    ] },
    "return-values": { examples: [{ output: ["4"] }, { output: ["Hi, Marc", "undefined"] }] },
    "function-expression": { examples: [{ output: ["Hello, Ali!"] }] },
    "quick-check": { output: ["9"] },
  },
  "javascript-immutable-vs-mutable": {
    "primitive-values": { examples: [
      { output: ["hello"] },
      { output: ["Halina", "Halina"] },
    ] },
    "mutable-items": { examples: [
      { output: ["Ali"] },
      { output: ["1,5,3"] },
      { output: ["1,2,3,4,5,6", "1,2,3,4"] },
    ] },
    "reassignment": { examples: [{ output: ["world"] }] },
    "shared-reference": { examples: [{ output: ["Ha", "Ha"] }] },
    "variable-reassignment": { examples: [
      { output: ["3", "1,2"] },
      { output: ["hello"], error: "TypeError" },
    ] },
    "const-reference-types": { examples: [{ output: ["10,2,3,4,5"], error: "TypeError" }] },
  },
  "javascript-objects": {
    "what-an-object-is": { examples: [
      { output: ["[object Object]"] },
      { output: ["[object Object]"] },
      { output: ["JavaScript", "1995"] },
      { output: ["object", "true"] },
    ] },
    "read-and-use-properties": { examples: [
      { output: ["JavaScript"] },
      { output: ["1995", "JavaScript"] },
      { output: ["true", "31"] },
      { output: ["undefined"] },
    ] },
    "change-properties": { examples: [
      { output: ["Sara"] },
    ] },
    "add-properties": { examples: [
      { output: ["20"] },
    ] },
    "delete-properties": { examples: [
      { output: ["undefined"] },
    ] },
    "freeze-properties": { examples: [
      { output: ["Sara"], error: "TypeError" },
    ] },
    "methods-and-this": { examples: [
      { output: ["Woof"] },
      { output: ["Hi, my name is Anjana"] },
    ] },
    "nested-values": { examples: [
      { output: ["tiramisu"] },
      { output: ["Spice", "Baby"] },
    ] },
    "built-in-objects": { examples: [
      { output: ["3.141592653589793", "5"] },
      { output: ["Objects"], browserOnly: true },
      { output: ["5", "HELLO"] },
    ] },
    "quick-check": { examples: [{ output: ["Dune 500"] }] },
  },
  "javascript-arrays": {
    "what-an-array-is": { output: ["", "pop,6,false", "echo,echo,echo"] },
    "length-and-indexes": { output: ["3", "plethora", "array", "undefined"] },
    "find-an-item": { output: ["2", "-1", "true", "false"] },
    "change-an-item": { output: ["variety"], error: "TypeError" },
    "add-and-remove-items": { output: ["plethora,variety,multitude", "cornucopia"] },
    "useful-array-methods": { output: ["a,b,c,d", "lions & tigers & bears oh my!", "1,2,3,4,5,6"] },
    "quick-check": { output: ["10,20,40", "30"] },
  },
  "javascript-conditions-ternary": {
    "if-and-else": { output: ["Passed"] },
    "truthy-and-falsy": { output: ["2 runs", "3 runs"] },
    "logical-and": { output: ["false", "0", "Welcome"] },
    "logical-or": { output: ["true", "Guest"] },
    "logical-not": { output: ["true", "true", "false"] },
    "ternary": { output: ["Passed"] },
    "try-it-yourself": { output: ["true", "Show lesson"] },
  },
  "javascript-operator-precedence": {
    "which-calculation-first": { output: ["6", "7", "6"] },
    "same-priority": { output: ["8", "2", "9", "5"] },
    "worked-example": { output: ["14", "14", "14", "14"] },
    "use-parentheses": { output: ["14", "42", "60"] },
    "try-it-yourself": { output: ["2", "18", "8"] },
  },
  "javascript-equality-operators": {
    "loose-equality": { output: ["true", "false", "true"] },
    "strict-equality": { output: ["true", "false", "true", "false"] },
    "loose-inequality": { output: ["false", "true", "false"] },
    "strict-inequality": { output: ["false", "true", "true"] },
    "surprising-comparisons": { output: ["true", "false", "true", "false", "false", "false", "true", "NaN", "false", "true"] },
    "try-it-yourself": { output: ["true", "false", "false", "true"] },
  },
  "javascript-introduction": {
    "your-first-line": { output: ["Hello"] },
    "a-program-is-a-list": { output: ["First", "Second", "Third"] },
  },
  "javascript-console-log": {
    "what-console-log-does": { output: ["Hi"] },
    "print-text": { output: ["Welcome to JavaScript", "Single quotes work too"] },
    "print-numbers": { output: ["42", "5", "2 + 3"] },
    "print-several-things": { output: ["Age: 20", "Sum: 5 done"] },
    "comments": { output: ["Hello"] },
    "mistake-missing-quote": { output: [], error: "SyntaxError" },
    "mistake-missing-parenthesis": { output: [], error: "SyntaxError" },
    "mistake-misspelled-name": { output: [], error: "ReferenceError" },
    "try-it-yourself": { output: ["Ali", "20", "Ali is 20"] },
  },
  "javascript-var-let-const": {
    "what-a-variable-is": { output: ["20"] },
    "meet-let": { output: ["20", "21"] },
    "meet-const": { output: ["My notebook", "My notebook"] },
    "meet-var": { output: ["1", "2"] },
    "where-to-use-which": { output: ["My notebook 4 15"] },
    "difference-changing": { output: ["let: 2", "var: 2"], error: "TypeError" },
    "difference-redeclaring": { output: ["2"] },
    "difference-braces": { output: ["still here", "undefined"] },
    "difference-before-its-line": { output: ["undefined", "now it has a value"] },
    "quick-check": { output: [], error: "TypeError" },
  },
  "javascript-primitive-types": {
    "every-value-has-a-type": { output: ["string", "number", "boolean"] },
    "string-number-boolean": { output: ["string", "number", "boolean", "50", "2525"] },
    "undefined-and-null": { output: ["undefined", "undefined", "null", "object"] },
    "bigint-and-symbol": { output: ["bigint", "symbol"] },
    "quick-check": { output: ["string"] },
  },
  "javascript-strings": {
    "what-a-string-is": { output: ["Ali", "false"] },
    "length-and-letters": { output: ["3", "A", "l", "5"] },
    "find-text": { output: ["1", "-1", "true", "false", "true", "3"] },
    "join-strings": { output: ["ALOHA!", "HelloAli", "Hello Ali"] },
    "change-case": { output: ["SARA", "Sara", "SARA", "aloha"] },
    "split-into-letters": { output: ["A,l,i"] },
    "quick-check": { output: ["Lahore"] },
  },
  "javascript-symbol": {
    "what-a-symbol-is": { output: ["Symbol(id)", "symbol"] },
    "text-inside-symbol-is-optional": { output: ["Symbol(id)", "id", "Symbol()", "Symbol()", "undefined"] },
    "every-symbol-is-unique": { output: ["false", "false", "Symbol() Symbol(id) Symbol(user metadata)"] },
    "what-the-description-does": { output: ["123", "undefined", "undefined"] },
    "why-not-just-strings": { output: ["Analytics information"] },
    "symbols-remove-that-problem": { output: ["Database information", "Analytics information", "false"] },
    "quick-check": { output: ["false"] },
  },
};
const expectedDetails = {
  "Run the inside-call example": [{ output: ["1"] }],
  "Why can't global code read counter?": [{ output: [], error: "ReferenceError" }],
  "Try the same thing with let": [{ output: [], error: "SyntaxError" }, { output: [], error: "ReferenceError" }],
};
const seenDetails = {};
for (const [articleSlug, sections] of Object.entries(articles)) {
  assert.equal(new Set(sections.map(section => section.id)).size, sections.length, articleSlug);
  for (const section of sections) {
    if (section.code) {
      const want = expected[articleSlug]?.[section.id];
      assert.ok(want, `missing expectation for ${articleSlug} ${section.id}`);
      if (want.browserOnly) {
        console.log(`Browser check required: /articles/${articleSlug}#${section.id}. Expected console: ${JSON.stringify(want.output)}`);
      } else {
        const result = execute(section.code);
        assert.equal(result.error, want.error ?? null, `${articleSlug} ${section.id}`);
        assert.deepEqual(result.output, want.output, `${articleSlug} ${section.id}`);
      }
    }
    const paragraphCodes = section.paragraphs.flatMap(paragraph => typeof paragraph === "string" || !paragraph.code ? [] : [paragraph.code]);
    for (const [index, code] of paragraphCodes.entries()) {
      const want = expected[articleSlug]?.[section.id]?.examples?.[index];
      assert.ok(want, `missing expectation for ${articleSlug} ${section.id} example ${index + 1}`);
      if (want.browserOnly) {
        console.log(`Browser check required: /articles/${articleSlug}#${section.id} example ${index + 1}. Expected console: ${JSON.stringify(want.output)}`);
      } else {
        const result = execute(code);
        assert.equal(result.error, want.error ?? null, `${articleSlug} ${section.id} example ${index + 1}`);
        assert.deepEqual(result.output, want.output, `${articleSlug} ${section.id} example ${index + 1}`);
      }
    }
    if (paragraphCodes.length) assert.equal(expected[articleSlug]?.[section.id]?.examples?.length, paragraphCodes.length, `${articleSlug} ${section.id} example count`);
    for (const block of section.blocks ?? []) {
      if (block.type === "details" && block.code) {
        const wants = expectedDetails[block.title];
        assert.ok(wants, `missing expectation for ${block.title}`);
        const want = wants[seenDetails[block.title] ?? 0];
        seenDetails[block.title] = (seenDetails[block.title] ?? 0) + 1;
        assert.ok(want, `missing expectation for repeat of ${block.title}`);
        const result = execute(block.code);
        assert.equal(result.error, want.error ?? null, block.title);
        assert.deepEqual(result.output, want.output, block.title);
      }
      if (block.type === "quiz") assert.equal(block.answers.filter(answer => answer.correct).length, 1);
    }
  }
}
const typeTable = allSections.flatMap(section => section.blocks ?? []).find(block => block.type === "table" && block.caption === "The seven primitive types");
assert.deepEqual(typeTable.rows.map(row => row[0]), ["string", "number", "boolean", "undefined", "null", "bigint", "symbol"]);
assert.equal(typeof null, "object");
assert.equal(typeof BigInt("12345678901234567890"), "bigint");
const tracedProgram = execute(principlesSource.join("\n"));
assert.equal(tracedProgram.error, null);
assert.deepEqual(Array.from(runInContext("[num, output, newOutput]", tracedProgram.context)), principlesSteps.at(-1).globals);
assert.deepEqual(principlesSteps.map(step => step.line), [null, 1, 2, 7, 2, 3, 4, 7, 8, 2, 3, 4, 8, null]);
for (const [call, input, start, end] of [[0, 3, 3, 7], [1, 10, 8, 12]]) {
  assert.deepEqual(principlesSteps.slice(start, end + 1).map(step => step.calls[call]), ["entered", "bound", "calculated", "returning", "closed"]);
  assert.equal(principlesSteps[start - 1].calls[call], "waiting");
  for (const step of principlesSteps.slice(start, end)) assert.equal(step.globals[call + 1], null, "the caller must wait for return");
  assert.equal(principlesSteps[end].globals[call + 1], runInContext(`multiplyBy2(${input})`, tracedProgram.context));
}
assert.equal(runInContext("typeof inputNumber", tracedProgram.context), "undefined", "parameters do not leak globally");
assert.equal(runInContext("typeof result", tracedProgram.context), "undefined", "local results do not leak globally");
assert.deepEqual(callStackSteps.map(step => step.stack), [
  [], ["global"], ["multiplyBy2(3)", "global"], ["global"],
  ["multiplyBy2(10)", "global"], ["global"], [],
]);
assert.equal(javascriptPrinciplesSections.find(section => section.id === "call-stack").paragraphs.length, 4);
const closureProgram = execute("let factoryCalls = 0; let returnedFunction;\n" + closureSource.join("\n")
  .replace("function createFunction() {", "function createFunction() { factoryCalls++;")
  .replace("return multiplyBy2;", "returnedFunction = multiplyBy2; return multiplyBy2;"));
assert.equal(closureProgram.error, null);
assert.equal(runInContext("generatedFunc === returnedFunction", closureProgram.context), true, "returning preserves the function object's identity");
assert.equal(runInContext("generatedFunc.name", closureProgram.context), "multiplyBy2", "storing the function under a new label keeps its name");
assert.equal(runInContext("factoryCalls", closureProgram.context), 1, "calling generatedFunc does not call createFunction again");
assert.equal(runInContext("result", closureProgram.context), closureSteps.at(-1).result);
assert.equal(runInContext("typeof num", closureProgram.context), "undefined", "the returned function's parameter remains local");
assert.equal(runInContext("typeof multiplyBy2", closureProgram.context), "undefined", "the inner function's label does not become global");
assert.deepEqual(closureSteps.map(step => step.line), [null, 1, 8, 2, 5, 8, 9, 2, 3, 3, 9, null]);
assert.deepEqual(closureSteps.slice(2, 6).map(step => step.outer), ["entered", "defined", "returning", "closed"]);
assert.ok(closureSteps.slice(0, 5).every(step => !step.generated), "generatedFunc waits until the outer function returns");
assert.ok(closureSteps.slice(5).every(step => step.generated), "the returned function remains in global memory");
assert.deepEqual(closureSteps.slice(6, 11).map(step => step.inner), ["entered", "bound", "calculated", "returning", "closed"]);
assert.ok(closureSteps.slice(6).every(step => step.outer === "closed"), "the outer call has already left the stack before the inner call");
assert.ok(closureSteps.slice(0, 10).every(step => step.result === null), "result waits until the inner function returns");
for (const [source, steps, updates, returned] of [
  [counterInsideSource, counterInsideSteps, [1], false],
  [counterReturnedSource, counterReturnedSteps, [1, 2], true],
]) {
  const program = execute("const snapshots = []; const results = []; let counter = 100;\n" + source.join("\n")
    .replace("counter++;", "counter++; snapshots.push(counter);")
    .replaceAll("newFunc();", "results.push(newFunc());"));
  assert.equal(program.error, null);
  assert.deepEqual(Array.from(runInContext("snapshots", program.context)), updates, "the supplied code updates the captured counter");
  assert.equal(runInContext("counter", program.context), 100, "the inner function never updates the global counter");
  assert.equal(runInContext("typeof add1", program.context), "undefined", "the add1 label stays local to outer");
  assert.equal(steps.at(-1).counter, updates.at(-1));
  assert.deepEqual(steps.flatMap(step => step.calls.includes("incremented") ? [step.counter] : []), updates, "the board matches the runtime counter updates");
  assert.ok(steps.every(step => step.line === null || step.line >= 1 && step.line <= source.length));
  const activeSteps = steps.filter(step => step.calls.some(stage => stage !== "waiting" && stage !== "closed"));
  assert.ok(activeSteps.every(step => step.outer === (returned ? "closed" : "defined")), "outer is paused for the inside call and closed for returned calls");
  assert.equal(activeSteps.filter(step => step.calls.includes("lookup-local")).length, updates.length);
  assert.equal(activeSteps.filter(step => step.calls.includes("lookup-outer")).length, updates.length);
  if (returned) {
    assert.deepEqual(Array.from(runInContext("results", program.context)), [undefined, undefined], "add1 changes counter but returns undefined");
    assert.equal(runInContext("newFunc.name", program.context), "add1");
    runInContext("function callElsewhere() { let counter = 999; newFunc(); } callElsewhere();", program.context);
    assert.deepEqual(Array.from(runInContext("snapshots", program.context)), [1, 2, 3], "a different caller's local counter cannot replace the captured counter");
    assert.equal(runInContext("counter", program.context), 100);
  }
}
const arrayProgram = execute("const snapshots = [];\n" + copyArraySource.join("\n")
  .replace("i < array.length", "(snapshots.push({ index: i, output: [...output] }), i < array.length)")
  .replace("output.push(array[i] * 2);", "output.push(array[i] * 2); snapshots.push({ index: i, output: [...output] });"));
assert.equal(arrayProgram.error, null);
assert.equal(JSON.stringify(runInContext("snapshots", arrayProgram.context)), JSON.stringify(copyArraySteps
  .filter(step => /^(Check |Multiply |Stop )/.test(step.title))
  .map(step => ({ index: step.index, output: step.output }))), "the loop trace matches live checks and pushes");
assert.equal(JSON.stringify(runInContext("result", arrayProgram.context)), JSON.stringify(copyArraySteps.at(-1).output));
assert.equal(JSON.stringify(runInContext("myArray", arrayProgram.context)), "[1,2,3]", "the input stays unchanged");
assert.equal(runInContext("myArray === result", arrayProgram.context), false, "output is a new array");
assert.equal(runInContext("typeof i", arrayProgram.context), "undefined", "the loop index does not leak");
assert.equal(runInContext("typeof output", arrayProgram.context), "undefined", "output stays local");
assert.equal(copyArraySteps.find(step => step.stage === "returning").line, 6);
assert.equal(copyArraySteps.find(step => step.stage === "closed").line, 10);
const callbackProgram = execute("const snapshots = [];\n" + callbackArraySource.join("\n")
  .replace("const output = [];", "const output = []; if (instructions !== multiplyBy2) throw Error('wrong reference');")
  .replace("i < array.length", "(snapshots.push({ event: 'check', index: i, output: [...output] }), i < array.length)")
  .replace("output.push(instructions(array[i]));", "const value = instructions(array[i]); snapshots.push({ event: 'return', index: i, output: [...output], value }); output.push(value); snapshots.push({ event: 'push', index: i, output: [...output] });")
  .replace("return input * 2;", "snapshots.push({ event: 'callback', input }); return input * 2;"));
assert.equal(callbackProgram.error, null);
const callbackSnapshots = JSON.parse(JSON.stringify(runInContext("snapshots", callbackProgram.context)));
assert.deepEqual(callbackSnapshots, callbackArraySteps.flatMap(step => {
  if (/^(Check |Stop )/.test(step.title)) return [{ event: "check", index: step.index, output: step.output }];
  if (step.title.startsWith("Call instructions")) return [{ event: "callback", input: step.index + 1 }];
  if (step.title.startsWith("Resume after")) return [{ event: "return", index: step.index, output: step.output, value: (step.index + 1) * 2 }];
  if (step.title.startsWith("Push ")) return [{ event: "push", index: step.index, output: step.output }];
  return [];
}), "callback calls finish before their returned values are pushed");
assert.equal(JSON.stringify(runInContext("result", callbackProgram.context)), JSON.stringify(callbackArraySteps.at(-1).output));
for (const name of ["input", "instructions", "output", "i"]) assert.equal(runInContext(`typeof ${name}`, callbackProgram.context), "undefined", `${name} stays local`);
for (const [index, input] of [1, 2, 3].entries()) {
  const start = callbackArraySteps.findIndex(step => step.title === `Call instructions(${input})`);
  assert.deepEqual(callbackArraySteps.slice(start, start + 6).map(step => step.callbacks[index]), ["entered", "bound", "calculated", "returning", "closed", "closed"]);
  assert.ok(callbackArraySteps.slice(start, start + 6).every(step => step.stage === "loop"), "the outer context remains open during callbacks");
}
const arrowMapProgram = execute("const snapshots = [];\n" + arrowMapSource.join("\n")
  .replaceAll("input => input * 2", "input => { const value = input * 2; snapshots.push({ input, value }); return value; }"));
assert.equal(arrowMapProgram.error, null);
assert.deepEqual(arrowMapProgram.output, ["6", "2,4,6"]);
const arrowCalls = JSON.parse(JSON.stringify(runInContext("snapshots", arrowMapProgram.context)));
assert.deepEqual(arrowCalls.map(call => call.input), [3, 1, 2, 3], "the named call runs before the three anonymous callbacks");
for (const [index, call] of arrowCalls.entries()) {
  const start = arrowMapSteps.findIndex(step => step.calls[index] === "entered");
  assert.ok(start > 0);
  assert.equal(arrowMapSteps[start - 1].calls[index], "waiting");
  assert.deepEqual(arrowMapSteps.slice(start, start + 5).map(step => step.calls[index]), ["entered", "bound", "calculated", "returning", "closed"]);
  if (index === 0) {
    assert.ok(arrowMapSteps.slice(start, start + 5).every(step => step.printed.length === 0), "the first function returns before the console prints");
    assert.deepEqual(arrowMapSteps[start + 5].printed, [String(call.value)]);
  } else {
    const previous = arrowCalls.slice(1, index).map(call => call.value);
    assert.ok(arrowMapSteps.slice(start, start + 5).every(step => step.map === "running"), "map remains on the stack during callback calls");
    for (const step of arrowMapSteps.slice(start, start + 5)) assert.deepEqual(step.output, previous, "map waits for the callback's return before storing its value");
    assert.deepEqual(arrowMapSteps[start + 5].output, [...previous, call.value]);
  }
}
assert.deepEqual(arrowMapSteps.at(-1).output, Array.from(runInContext("result", arrowMapProgram.context)));
assert.deepEqual(arrowMapSteps.at(-1).printed, [arrowMapProgram.output[0], `[${arrowMapProgram.output[1]}]`]);
assert.equal(runInContext("typeof input", arrowMapProgram.context), "undefined", "arrow parameters do not leak globally");
assert.ok(arrowMapSteps.every(step => step.line === null || step.line >= 1 && step.line <= arrowMapSource.length));
assert.equal(javascriptGeneralizingFunctionsSections.length, 11);
console.log(`The execution-context trace and every Node-compatible snippet across the ${Object.keys(articles).length} JavaScript lessons match JavaScript execution.`);

if (process.argv[2]) {
  const base = process.argv[2];
  const slug = "javascript-introduction";
  async function page(path) {
    const response = await fetch(new URL(path, base));
    assert.equal(response.status, 200, path);
    return response.text();
  }
  for (const [articleSlug, sections] of Object.entries(articles)) {
    const guide = await page(`/articles/${articleSlug}`);
    assert.match(guide, /topic-javascript/);
    assert.match(guide, /variables-hero-art/);
    if (articleSlug === "javascript-principles") assert.doesNotMatch(guide, /code-runner-editor/);
    else assert.match(guide, /code-runner-editor/);
    for (const section of sections) assert.ok(guide.includes(`id="${section.id}"`), `${articleSlug} ${section.id}`);
    assert.equal(new Set(sections.map(section => section.id)).size, sections.length, articleSlug);
  }
  const slugs = Object.keys(articles);
  const categoryLessons = {
    Basic: slugs.filter(slug => !["javascript-symbol", "javascript-event-loop", "javascript-functions", "javascript-arrow-functions", "javascript-principles", "javascript-generalizing-functions", "javascript-closure", "javascript-type-coercion-metaprogramming", "javascript-asynchronous-event-loop", "javascript-classes-prototypes"].includes(slug)),
    Advanced: ["javascript-symbol", "javascript-event-loop"],
    Functions: ["javascript-functions", "javascript-arrow-functions"],
    "Principles of JavaScript": ["javascript-principles"],
    "Callbacks and higher order functions": ["javascript-generalizing-functions"],
    Closure: ["javascript-closure"],
    "Type Coercion & Metaprogramming": ["javascript-type-coercion-metaprogramming"],
    "Asynchronous JavaScript & the Event Loop": ["javascript-asynchronous-event-loop"],
    "Classes & Prototypes (OOP)": ["javascript-classes-prototypes"],
  };
  assert.match(await page("/articles/javascript-map-filter-reduce"), /class="snapshot-lab variables-lab reduce-lab"/, "the reduce stepper renders");
  const principlesLesson = await page("/articles/javascript-principles");
  assert.doesNotMatch(principlesLesson, /Run it yourself|id="quick-check"|Which value does inputNumber hold during the second call\?/);
  assert.match(principlesLesson, /Follow the thread of execution/, "the execution-context trace renders");
  assert.match(principlesLesson, /<div class="execution-board"><\/div>/, "the blackboard starts with no runtime panels");
  assert.match(principlesLesson, /Watch the stack change/, "the dedicated call stack walkthrough renders");
  assert.doesNotMatch(principlesLesson, /<dt>(num|multiplyBy2|output|newOutput|inputNumber|result)<\/dt>/, "the blackboard starts with no memory entries");
  const closureLesson = await page("/articles/javascript-closure");
  assert.doesNotMatch(closureLesson, /href="[^"]*javascript-hard-parts/);
  assert.equal((await fetch(new URL("/articles/javascript-hard-parts", base))).status, 404);
  assert.match(closureLesson, /Follow the returned function/, "the closure walkthrough renders");
  assert.match(closureLesson, /closure.js/, "the supplied returned-function code renders");
  assert.equal((closureLesson.match(/<div class="execution-board closure-board"><\/div>/g) ?? []).length, 3, "all three closure boards start empty like Principles");
  for (const label of ["Call add1 inside outer", "Call add1 after outer returns", "closure-inside.js", "closure-returned.js"]) assert.ok(closureLesson.includes(label), `${label} renders`);
  assert.doesNotMatch(closureLesson, /<dt>(createFunction|generatedFunc|multiplyBy2|num|result)<\/dt>/, "closure memory appears only as the trace advances");
  assert.match(closureLesson, /href="#trace-the-code"/, "the hero links to the blackboard");
  const generalizingLesson = await page("/articles/javascript-generalizing-functions");
  assert.match(generalizingLesson, /Functions are values/, "the first-class functions explanation renders in the callback lesson");
  assert.match(generalizingLesson, /arrow-map.js/, "the arrow and map execution trace renders");
  assert.match(generalizingLesson, /<div class="execution-board arrow-map-board"><\/div>/, "the arrow and map board starts empty");
  assert.match(generalizingLesson, /callbacks.js/, "the callback trace renders below the array examples");
  assert.equal((generalizingLesson.match(/class="execution-board copy-array-board"><\/div>/g) ?? []).length, 2, "both array boards start empty");
  assert.match(generalizingLesson, /copy-array.js/, "the array trace renders in the callback lesson");
  assert.match(generalizingLesson, /<div class="execution-board copy-array-board"><\/div>/, "the array board starts empty");
  const eventLoopLesson = await page("/articles/javascript-event-loop");
  assert.match(eventLoopLesson, /Watch one event-loop turn unfold\./, "the event loop trace renders");
  for (const label of ["CALL STACK", "MICROTASK QUEUE", "TASK QUEUE", "EVENT"]) assert.ok(eventLoopLesson.includes(label), `event loop diagram label: ${label}`);
  const referenceLesson = await page("/articles/javascript-immutable-vs-mutable");
  assert.equal((referenceLesson.match(/class="reference-memory" role="img"/g) ?? []).length, 1, "the supplied object reference diagram renders");
  assert.equal((referenceLesson.match(/class="primitive-memory" role="img"/g) ?? []).length, 1, "the supplied primitive value diagram renders");
  for (const label of ["staff2", "staff", "Strengthened", "43", "reading", "swimming", "student2", "student1", "Halina"]) {
    assert.ok(referenceLesson.includes(label), `source diagram label: ${label}`);
  }
  for (const [category, lessons] of Object.entries(categoryLessons)) {
    for (let index = 0; index < lessons.length - 1; index += 1) {
      assert.match(await page(`/articles/${lessons[index]}`), new RegExp(`href="/articles/${lessons[index + 1]}"`), `${lessons[index]} links to the next ${category} lesson`);
    }
    assert.match(await page(`/articles/${lessons.at(-1)}`), /series-next is-disabled/, `${category} ends at its final lesson`);
  }
  const stringsNavigation = await page("/articles/javascript-strings");
  assert.match(stringsNavigation, /class="series-nav-card series-next" href="\/articles\/javascript-operator-precedence"/);
  assert.doesNotMatch(stringsNavigation, /class="series-nav-card series-next" href="\/articles\/javascript-symbol"/);
  assert.match(await page(`/articles/${slug}`), /What JavaScript is/);
  assert.match(await page("/articles/javascript-var-let-const"), /Read both examples without interacting/);
  assert.match(await page(`/articles/${Object.keys(articles).at(-1)}`), /In preparation/);
  assert.match(await page("/articles/javascript-operator-precedence"), /<li><strong>An operator<\/strong>[^<]+<ul><li><strong>\+<\/strong> adds\.<\/li>/, "operator signs render as nested list items");
  assert.match(await page("/articles/javascript-equality-operators"), /<li><strong>A comparison operator<\/strong>[^<]+<ul><li><strong>Operands<\/strong>/, "comparison details render as nested list items");
  assert.match(await page("/articles/javascript-equality-operators"), /id="interview-questions"[^>]*>[\s\S]*?<h2>Interview questions<\/h2>/, "equality interview questions render");
  const home = await page("/");
  assert.ok(home.includes("/courses/javascript"), "the home page links to the JavaScript course");
  assert.match(home, /href="\/learn\/git"/);
  assert.doesNotMatch(home, />Web development</);
  for (const query of ["JavaScript", "javascript", "JAVASCRIPT", "JavaScript&topic=Git"]) {
    const archive = await page(`/articles?topic=${query}`);
    assert.ok(archive.includes(`/articles/${slug}`));
    assert.match(archive, /aria-label="JavaScript sections"/);
    assert.doesNotMatch(archive, /href="\/articles\/git-is-a-time-machine"/);
  }
  assert.match(await page("/articles?topic=unknown"), /No articles match this course yet/);
  for (const query of ["Web", "web", "WEB"]) {
    const response = await fetch(new URL(`/articles?topic=${query}`, base), { redirect: "manual" });
    assert.equal(response.status, 307);
    assert.equal(response.headers.get("location"), "/articles?topic=JavaScript");
  }
  assert.equal((await fetch(new URL("/articles/internet-request-journey", base))).status, 404);
  assert.equal((await fetch(new URL("/articles/javascript-variables-and-values", base))).status, 404);
  const removedInterviewSlug = "javascript-equality-truthiness-interview-questions";
  assert.equal((await fetch(new URL(`/articles/${removedInterviewSlug}`, base))).status, 404);
  const oldTopics = await fetch(new URL("/topics", base), { redirect: "manual" });
  assert.equal(oldTopics.status, 308);
  assert.equal(oldTopics.headers.get("location"), "/courses");
  const courses = await page("/courses");
  assert.match(courses, /Choose your course/);
  assert.match(courses, /href="\/courses\/javascript"/);
  assert.match(courses, new RegExp(`${slugs.length}<!-- --> <!-- -->articles`));
  assert.doesNotMatch(home + courses, />Topics<|href="\/topics"/);
  const course = await page("/courses/javascript");
  assert.doesNotMatch(course, /Lesson [0-9]+:|<div class="card-topline"><span>JavaScript<\/span><span>/);
  const groupedSlugs = [];
  for (const category of ["Basic", "Advanced", "Functions", "Mental Model", "Interviews", "Performance", "OOP"]) {
    const id = category.toLowerCase().replaceAll(" ", "-");
    assert.ok(course.includes(`href="#${id}"`));
    const section = course.match(new RegExp(`<section[^>]*id="${id}"[^>]*>([\\s\\S]*?)</section>`))?.[1];
    assert.ok(section, `${category} section exists`);
    const listed = [...section.matchAll(/<h[34]><a href="\/articles\/([^"]+)"/g)].map(match => match[1]);
    const expected = category === "Mental Model" ? [...categoryLessons["Principles of JavaScript"], ...categoryLessons["Callbacks and higher order functions"], ...categoryLessons.Closure, ...categoryLessons["Type Coercion & Metaprogramming"], ...categoryLessons["Asynchronous JavaScript & the Event Loop"], ...categoryLessons["Classes & Prototypes (OOP)"]] : categoryLessons[category] ?? [];
    assert.deepEqual(listed, expected, `${category} articles are separate and in lesson order`);
    if (category === "Mental Model") {
      assert.equal((section.match(/class="articles-grid"/g) ?? []).length, 1);
      assert.doesNotMatch(section, /<h3>[^<]/, "chapter titles appear only inside the cards");
      for (const group of ["Principles of JavaScript", "Callbacks and higher order functions", "Closure", "Type Coercion & Metaprogramming", "Asynchronous JavaScript & the Event Loop", "Classes & Prototypes (OOP)"]) {
        const groupId = group.replaceAll("&", "&amp;").toLowerCase().replaceAll(" ", "-");
        assert.ok(section.includes(`<article id="${groupId}"`), `the ${group} link targets its card`);
      }
    }
    if (!listed.length) assert.match(section, /No articles yet/);
    for (const articleSlug of listed) {
      const articlePage = await page(`/articles/${articleSlug}`);
      const articleCategory = Object.keys(categoryLessons).find(group => categoryLessons[group].includes(articleSlug));
      const articleCategoryId = articleCategory.replaceAll("&", "&amp;").toLowerCase().replaceAll(" ", "-");
      assert.ok(articlePage.includes(`href="/courses/javascript#${articleCategoryId}"`));
      assert.doesNotMatch(articlePage, /Lesson [0-9]+:/);
    }
    groupedSlugs.push(...listed);
  }
  assert.deepEqual(groupedSlugs.sort(), [...slugs].sort(), "every JavaScript article appears exactly once");
  const articleNavigation = await page("/articles/javascript-operator-precedence");
  assert.match(articleNavigation, /aria-label="JavaScript course navigation"/);
  assert.match(articleNavigation, /class="series-nav-card series-previous" href="\/articles\/javascript-strings"/);
  assert.match(articleNavigation, /class="series-nav-card series-course" href="\/courses\/javascript#basic"/);
  assert.match(articleNavigation, /class="series-nav-card series-next" href="\/articles\/javascript-equality-operators"/);
  const sitemap = await page("/sitemap.xml");
  for (const html of [home, course, sitemap, await page("/articles?topic=JavaScript"), await page("/articles/javascript-conditions-ternary")]) {
    assert.ok(!html.includes(removedInterviewSlug), "removed interview article is not linked or indexed");
  }
  assert.ok(sitemap.includes(`/articles/${slug}`));
  assert.ok(!sitemap.includes("internet-request-journey"));
  assert.ok(sitemap.includes("/courses/javascript"));
  assert.ok(!sitemap.includes("/topics"));
  assert.match(await page("/articles/git-is-a-time-machine"), /href="\/learn\/git\?view=guides"/);
  assert.match(await page("/articles/generative-ai-vs-agentic-ai"), /topic-ai/);
  console.log("Courses, JavaScript categories, case handling, legacy URLs, series links, and sitemap pass.");
}
