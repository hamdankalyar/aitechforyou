import type { ArticleSection } from "@/lib/articles";

export const javascriptTypeCoercionSections: ArticleSection[] = [
  {
    id: "form-input",
    heading: "Math Operators & User-Submitted Data",
    paragraphs: [
      "**Type coercion** happens when an operation converts a value to the type it needs.",
      "**A text field** gives you a string even when someone types digits.",
      "**Addition** can join that text to another value.",
      "**Number** converts text to a number explicitly.",
      "**Blank input** converts to zero with Number.",
      "**Invalid numeric text** converts to NaN.",
      "**NaN** stands for \"not a number\".",
      "**quantity + 1** appends the character 1 to the text 12.",
      "**Number(quantity)** produces the number 12 before the addition runs.",
      "**trim()** removes spaces so a whitespace-only field can be detected before conversion.",
      { text: "**Converting the quantity first** lets a checkout add one spare item.", code: `const quantity = "12";
console.log(quantity + 1); // 121
console.log(Number(quantity) + 1); // 13
console.log(Number.isNaN(Number("12 boxes"))); // true` },
      { text: "**A quantity check** can distinguish an empty field from a real zero.", code: `function readQuantity(text) {
  if (text.trim() === "") return "missing";
  const value = Number(text);
  return Number.isInteger(value) && value >= 0 ? value : "invalid";
}
console.log(readQuantity("  ")); // missing
console.log(readQuantity("0")); // 0
console.log(readQuantity("3 boxes")); // invalid` },
      "**An operand** is a value an operator acts on.",
      "**An input element's value property** returns text even for a number input.",
    ],
    blocks: [{
      type: "flashcards",
      title: "Math Operators & User-Submitted Data",
      cards: [
        { question: "A guest types 8 into a text field. What type is the field value?", answer: "The field value is a string." },
        { question: "How can you add a spare seat to a quantity entered as text?", answer: "Convert the quantity with Number before adding the spare seat." },
        { question: "Why check for blank input before calling Number?", answer: "Number converts an empty string to zero." },
        { question: "What does the operator act on in price * quantity?", answer: "Its operands are the values of price and quantity." },
        { question: "How do a * b and multiply(a, b) receive the same inputs?", answer: "The operator takes adjacent operands. The function receives arguments in parentheses." },
        { question: "Why does implicit conversion help when multiplying a form value?", answer: "The browser exposes the input's value as text. Multiplication can convert numeric text for the calculation." },
      ],
    }],
  },
  {
    id: "math-operators",
    heading: "Math Operator Type Coercion",
    paragraphs: [
      "**A primitive** is a value such as a number or string that is not an object.",
      "**Binary +** first asks each operand for a primitive value.",
      "**A string on either side** makes + join both primitive values as text.",
      "**Subtraction** requests numeric operands.",
      "**Multiplication** also requests numeric operands.",
      "**Mixing Number and BigInt** in arithmetic throws a TypeError.",
      "**2 + 3** gives the numeric subtotal 5 in the first expression.",
      "**The trailing string** turns that subtotal into the text \"54\".",
      "**Starting with \"2\"** makes the first subtotal the text \"23\".",
      "**The final addition** appends 4 to that text.",
      "**Unary plus** requests a number from its single operand.",
      "**The product** becomes a number before the final addition runs.",
      { text: "**Convert the fee** before adding it to the subtotal.", code: `const copies = "4";
const fee = "2";
console.log(3 * copies + fee); // 122
console.log(3 * copies + +fee); // 14` },
    ],
    code: `console.log(2 + 3 + "4"); // 54
console.log("2" + 3 + 4); // 234
console.log("24" - "4"); // 20
console.log("6" * "4"); // 24`,
    blocks: [{
      type: "flashcards",
      title: "Math Operator Type Coercion",
      cards: [
        { question: "What does \"6\" * \"7\" produce?", answer: "Multiplication converts both strings to numbers and produces 42." },
        { question: "Why does \"6\" + \"7\" produce \"67\"?", answer: "The addition operator joins the two strings." },
        { question: "What happens when you subtract a BigInt from a Number?", answer: "Mixing these numeric types in subtraction throws a TypeError." },
        { question: "Why can a checkout multiply a text quantity correctly and still calculate the wrong total?", answer: "A text surcharge makes the later addition concatenate." },
        { question: "Why is \"12\" < \"3\" true but \"12\" < 3 false?", answer: "Two strings compare by character order. With a number on one side, these operands compare numerically." },
        { question: "What do division, remainder, and exponentiation do with numeric strings?", answer: "They convert the operands to numbers before calculating." },
      ],
    }],
  },
  {
    id: "to-boolean",
    heading: "ToBoolean Coercion",
    paragraphs: [
      "**A condition** tests a value as true or false.",
      "**Falsy primitives** are false, numeric zero, 0n, NaN, the empty string, null and undefined.",
      "**A nonempty string** is truthy even when its text says false.",
      "**An empty array** is truthy even when its length is zero.",
      "**Boolean([])** tests the array object itself.",
      "**[].length** counts the entries in the array.",
      "**The count zero** makes the last test false.",
      "**A whitespace-only string** passes an if test because it has characters.",
      "**Loose equality with zero** converts a whitespace-only string to a number.",
      "**A zero donation** can be valid even when a blank donation needs a prompt.",
      { text: "**The kind of test** changes how the same field is interpreted.", code: `const entry = " ";
console.log(Boolean(entry)); // true
console.log(entry == 0); // true
console.log(entry === 0); // false
console.log(entry.trim() === ""); // true` },
    ],
    code: `console.log(Boolean("false")); // true
console.log(Boolean([])); // true
console.log(Boolean([].length)); // false`,
    blocks: [{
      type: "flashcards",
      title: "ToBoolean Coercion",
      cards: [
        { question: "Would the string \"false\" pass an if test?", answer: "Yes. Every nonempty string is truthy." },
        { question: "How can you check whether an array contains any items?", answer: "Test whether its length is greater than zero." },
        { question: "What does Boolean(NaN) return?", answer: "It returns false." },
        { question: "Why can a space pass an if test and still compare loosely equal to zero?", answer: "The condition tests string length for truthiness. Loose equality with zero requests numeric conversion." },
        { question: "Would if (quantity) accept either numeric zero or an empty string?", answer: "Neither passes. The nonempty string \"0\" does pass." },
        { question: "Why does \"\" == 0 pass while \"\" === 0 fails?", answer: "Loose equality converts the empty string to zero. Strict equality preserves the type difference." },
        { question: "How can a donation form tell an intentional zero from a skipped field?", answer: "Check the trimmed text for emptiness before converting it to a number." },
      ],
    }],
  },
  {
    id: "coercion-rules",
    heading: "Coercion Rules & Operators",
    paragraphs: [
      "**Strict equality (===)** compares values without converting their types.",
      "**Loose equality (==)** follows conversion rules when the types differ.",
      "**Less than (<)** compares two strings in UTF-16 code unit order.",
      "**A numeric comparison** gives a different answer for these same digits.",
      "**\"10\" < \"2\"** is decided by the first characters because \"1\" comes before \"2\".",
      "**Number(\"10\")** changes the left operand to the quantity ten.",
      "**Mixed number and string operands** also request a numeric comparison with <.",
      "**String interpolation** converts a value to text inside a template literal.",
      "**Logical AND** tests the left operand for truthiness.",
      "**Logical OR** returns the right operand when the left operand is falsy.",
      "**Logical NOT** returns the opposite Boolean.",
      { text: "**Explicit conversions** show which distinctions disappear in arithmetic.", code: `console.log(Number(true)); // 1
console.log(Number(false)); // 0
console.log(Number(null)); // 0
console.log(Number(undefined)); // NaN
console.log(typeof NaN); // number` },
    ],
    code: `console.log("10" === 10); // false
console.log("10" == 10); // true
console.log("10" < "2"); // true
console.log(Number("10") < Number("2")); // false`,
    blocks: [{
      type: "flashcards",
      title: "Coercion Rules & Operators",
      cards: [
        { question: "Which equality operator distinguishes form text from the same digits stored as a number?", answer: "Strict equality (===) checks the types before comparing the values." },
        { question: "Why is \"20\" less than \"3\" in a string comparison?", answer: "The first differing characters decide the order, and \"2\" comes before \"3\"." },
        { question: "What does \"20\" == 20 evaluate to?", answer: "It evaluates to true because loose equality converts the string to a number." },
        { question: "Why does 0 || 5 give 5 even when zero is a valid entry?", answer: "OR tests the left operand for truthiness, so zero selects the fallback." },
        { question: "Which missing value becomes zero when converted to a number?", answer: "Number(null) gives zero. Number(undefined) gives NaN." },
        { question: "Which conversions do multiplication, string interpolation, and an if condition request?", answer: "Numeric, string, and Boolean conversion, respectively." },
        { question: "What does +\"08\" produce?", answer: "Unary plus converts the string to the number 8." },
        { question: "Which common missing or empty values fail a Boolean test?", answer: "null, undefined, the empty string, zero, and NaN are all falsy." },
      ],
    }],
  },
  {
    id: "stack-and-heap",
    heading: "Stack Memory vs. Heap Memory",
    paragraphs: [
      "**The stack** is a model for tracking active function calls.",
      "**The heap** is a model for storage that can outlive a call.",
      "**Object assignment** copies a reference to the same object.",
      "**Property changes** are visible through every reference to that object.",
      "**Reassignment** makes one variable refer to a different value.",
      "**copy.cups = 3** updates the object still reachable through order.",
      "**The second object literal** gives copy a new destination with nine cups.",
      "**Identity** can be checked with order === copy after each assignment.",
      "**Two object literals** allocate separate objects even when every field matches.",
      "**A field comparison** checks the values your application cares about.",
      { text: "**Comparing an appointment** by room gives a different answer from comparing object identity.", code: `const saved = { room: "East" };
const form = { room: "East" };
console.log(saved == form); // false
console.log(saved === form); // false
console.log(saved.room === form.room); // true` },
    ],
    code: `const order = { cups: 1 };
let copy = order;
copy.cups = 3;
copy = { cups: 9 };
console.log(order.cups); // 3
console.log(copy.cups); // 9`,
    blocks: [{
      type: "flashcards",
      title: "Stack Memory vs. Heap Memory",
      cards: [
        { question: "What does assigning a shopping cart object to another variable copy?", answer: "The assignment copies a reference to the same cart." },
        { question: "Why can both variables see an item added through one of them?", answer: "Both references still point to the object that changed." },
        { question: "What happens to the original cart if you reassign the second variable?", answer: "The first variable still refers to the original cart." },
        { question: "Would changing === to == make two objects with identical fields equal?", answer: "Both operators compare identity when both operands are objects." },
        { question: "In the stack-and-heap model, what does an object variable store?", answer: "A reference to an object in the heap. Assigning a primitive copies its value." },
      ],
    }],
  },
  {
    id: "date-objects",
    heading: "Date Objects",
    paragraphs: [
      "**A Date** represents an instant with a timestamp in milliseconds.",
      "**The epoch** is midnight UTC at the start of January 1, 1970.",
      "**getTime()** reads the numeric timestamp.",
      "**Subtracting dates** gives the elapsed milliseconds.",
      "**A trailing Z** specifies UTC in an ISO date string.",
      "**Numeric conversion** extracts the timestamp from each date for subtraction.",
      "**Two seconds** account for the difference of 2000 milliseconds.",
      "**Dividing the difference by 1000** expresses the interval in seconds.",
      "**The timestamp** lives in an internal slot on the date.",
      "**A computed key** lets ordinary properties coexist with that timestamp.",
      { text: "**A label on a date** can change independently of its time.", code: `const visit = new Date(1000);
const key = "room";
visit[key] = "East";
console.log(visit.room); // East
console.log(visit.getTime()); // 1000` },
    ],
    code: `const start = new Date("2026-01-01T00:00:00Z");
const end = new Date("2026-01-01T00:00:02Z");
console.log(end - start); // 2000
console.log(new Date(0).getTime()); // 0`,
    blocks: [{
      type: "flashcards",
      title: "Date Objects",
      cards: [
        { question: "Which Date method gives you milliseconds since the Unix epoch?", answer: "Use getTime()." },
        { question: "What unit do you get when you subtract a start date from an end date?", answer: "The difference is measured in milliseconds." },
        { question: "What does the trailing Z in an ISO date string mean?", answer: "The time is expressed in UTC." },
        { question: "Does attaching a room label to a Date change the instant it represents?", answer: "No. The label is an ordinary property separate from the internal timestamp." },
        { question: "Which instant does new Date(0) represent?", answer: "Midnight UTC on January 1, 1970." },
        { question: "If key holds \"room\", which property does visit[key] = \"East\" set?", answer: "It sets visit.room because the brackets evaluate key." },
        { question: "A save happened at 8000 ms. Does a retry at 9500 ms meet a two-second minimum?", answer: "No. Only 1500 ms elapsed, so the earliest allowed retry is at 10000 ms." },
      ],
    }],
  },
  {
    id: "to-primitive",
    heading: "ToPrimitive Coercion",
    paragraphs: [
      "**ToPrimitive** asks an object for a single primitive value.",
      "**A conversion hint** tells an object which kind of primitive the operation prefers.",
      "**A number hint** normally tries valueOf before toString.",
      "**A string hint** normally tries toString before valueOf.",
      "**Date** treats the default hint like a string hint.",
      "**A failed ordinary conversion** throws TypeError if neither method returns a primitive.",
      "**Number(row)** accepts the primitive 5 returned by valueOf.",
      "**String(row)** gets its label directly from toString.",
      "**Returning an object from valueOf** makes ordinary numeric conversion try toString next.",
      "**Date subtraction** requests a number hint from each date's built-in conversion hook.",
      "**Converting a plain empty object** to a number normally produces NaN.",
    ],
    code: `const row = {
  valueOf() { return 5; },
  toString() { return "5 seats"; }
};
console.log(Number(row)); // 5
console.log(String(row)); // 5 seats`,
    blocks: [{
      type: "flashcards",
      title: "ToPrimitive Coercion",
      cards: [
        { question: "For an ordinary object, which method does Number try first when there is no custom conversion hook?", answer: "It tries valueOf first." },
        { question: "What happens if valueOf returns the object itself during numeric conversion?", answer: "JavaScript tries toString next." },
        { question: "What happens if neither ordinary conversion method produces a primitive?", answer: "The conversion throws a TypeError." },
        { question: "Why does subtracting two dates work when subtracting two empty objects gives NaN?", answer: "Dates supply numeric timestamps. Ordinary empty objects convert through text that cannot be parsed as a number." },
        { question: "What tells a conversion hook whether an operation prefers text or a number?", answer: "The operation supplies a string, number, or default hint." },
        { question: "Two objects return 20 and 7 for the number hint. What does subtraction produce?", answer: "Both hooks run with the number hint, then 20 minus 7 gives 13." },
        { question: "Two Date instances are half a second apart. Is their difference below 1000?", answer: "Yes. Subtraction uses their timestamps, giving a difference of 500 milliseconds." },
      ],
    }],
  },
  {
    id: "implement-to-primitive",
    heading: "Implement @@toPrimitive",
    paragraphs: [
      "**@@toPrimitive** is the specification name for the Symbol.toPrimitive key.",
      "**Symbol.toPrimitive** names a method JavaScript checks before the ordinary conversion methods.",
      "**Number** supplies the number hint.",
      "**String** supplies the string hint.",
      "**Binary +** supplies the default hint.",
      "**Returning an object** from this hook throws TypeError.",
      "**The bracketed method name** uses the symbol itself as the property key.",
      "**String(fare)** selects the branch that returns the label.",
      "**fare + 2** selects the numeric branch before adding two credits.",
      "**A key spelled \"toPrimitive\"** is an ordinary string property.",
      "**Comparing two objects directly** bypasses their conversion hooks.",
      { text: "**Numeric conversion** lets two different tickets represent the same seat.", code: `function ticket(seat) {
  return { [Symbol.toPrimitive]() { return seat; } };
}
const printed = ticket(12);
const digital = ticket(12);
console.log(printed === digital); // false
console.log(+printed === +digital); // true` },
    ],
    code: `const fare = {
  [Symbol.toPrimitive](hint) {
    return hint === "string" ? "five credits" : 5;
  }
};
console.log(Number(fare)); // 5
console.log(String(fare)); // five credits
console.log(fare + 2); // 7`,
    blocks: [{
      type: "flashcards",
      title: "Implement @@toPrimitive",
      cards: [
        { question: "Which property lets a fare object choose its own text and numeric representations?", answer: "Define a method at Symbol.toPrimitive." },
        { question: "Which hint does adding a fare object to a number pass to its conversion hook?", answer: "Binary + passes the default hint." },
        { question: "Can a conversion hook return an object containing the price?", answer: "Returning an object throws a TypeError. The hook must return a primitive." },
        { question: "How can distinct objects compare equal by their numeric codes?", answer: "Convert each to its numeric code before comparing the primitive values." },
        { question: "How could you install a conversion function named convert on an existing fare object?", answer: "Assign fare[Symbol.toPrimitive] = convert." },
        { question: "What value are you inspecting when you log Symbol.toPrimitive itself?", answer: "The symbol key itself, usually displayed as Symbol(Symbol.toPrimitive)." },
        { question: "What does +{} produce for an ordinary empty object?", answer: "NaN. Its default primitive representation is text that cannot be converted to a number." },
      ],
    }],
  },
  {
    id: "symbols",
    heading: "Symbols & Metaprogramming",
    paragraphs: [
      "**A property key** identifies a value stored on an object.",
      "**A symbol** can act as a unique property key.",
      "**Matching descriptions** do not make two fresh symbols equal.",
      "**A well-known symbol** is a shared key with a meaning defined by JavaScript.",
      "**Metaprogramming** customizes a language operation through hooks such as Symbol.toPrimitive.",
      "**Symbol.iterator** tells a for...of loop how to obtain an iterator.",
      "**bag[first]** reads the property stored under the original symbol.",
      "**bag[second]** searches for a different key with the same description.",
      { text: "**Two labels with the same spelling** can identify different properties.", code: `const first = Symbol("tag");
const second = Symbol("tag");
const bag = { [first]: "fragile" };
console.log(bag[first]); // fragile
console.log(bag[second]); // undefined` },
      { text: "**A custom iterator** lets a loop read the stops from a route object.", code: `const route = {
  stops: ["Park", "Museum"],
  [Symbol.iterator]() { return this.stops.values(); }
};
for (const stop of route) {
  console.log(stop); // Park, then Museum
}` },
      "**Object.keys** lists enumerable own string keys.",
      "**Object.getOwnPropertySymbols** lists an object's own symbol keys.",
      "**A symbol hook** can coexist with an older method of the same description.",
      "**TypeScript annotations** are removed before JavaScript runs.",
      "**Converting form text** still requires a runtime operation in TypeScript.",
    ],
    blocks: [{
      type: "flashcards",
      title: "Symbols & Metaprogramming",
      cards: [
        { question: "Can two calls to Symbol(\"label\") read the same property by using that description?", answer: "Each call creates a distinct key. Reading the property requires the original symbol." },
        { question: "Why can different objects respond to the same Symbol.toPrimitive hook?", answer: "Symbol.toPrimitive is a well-known symbol shared by the language." },
        { question: "Which symbol lets an object define how a for...of loop visits its values?", answer: "Symbol.iterator identifies the method that supplies the iterator." },
        { question: "Does an empty Object.keys result prove that an object has no own properties?", answer: "No. An object can still have symbol keys or non-enumerable string keys." },
        { question: "Will annotating a form value as a number convert its digits at runtime?", answer: "No. Parse or convert the actual text." },
        { question: "Why is an existing method named toPrimitive safe when an object gains the symbol hook?", answer: "The string key and the well-known symbol identify separate properties." },
        { question: "Which hint does String(fare) pass, and which does \"\" + fare pass?", answer: "String passes \"string\". Binary addition passes \"default\" before deciding whether to concatenate." },
        { question: "What hint does Number(fare) pass to the symbol hook?", answer: "\"number\", because the conversion explicitly requests a numeric value." },
      ],
    }],
  },
  {
    id: "quick-check",
    heading: "Run it yourself",
    paragraphs: [
      "**Try** changing the input from \"12\" to \"012\" in the form example above.",
      "**Predict** what each addition prints before pressing Run.",
    ],
    blocks: [{ type: "quiz", question: 'What does "012" + 1 produce?', answers: [
      { text: 'The string "0121".', correct: true, explanation: "The string operand makes + join the two values as text." },
      { text: "The number 13.", correct: false, explanation: "Converting the input with Number first would give 13." },
      { text: 'The string "13".', correct: false, explanation: "Joining text preserves the leading zero." },
    ] }],
  },
  {
    id: "remember",
    heading: "Remember",
    paragraphs: [
      "**Form values** can look numeric while still holding text.",
      "**The operator** determines which conversion JavaScript requests.",
      "**A conversion hint** describes how an object is being used.",
      "**Symbol.toPrimitive** lets an object supply its own conversion method.",
    ],
  },
];
