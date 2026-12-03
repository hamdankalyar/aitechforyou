import type { ArticleSection } from "@/lib/articles";

export const javascriptClassesPrototypesSections: ArticleSection[] = [
  {
    id: "object-oriented-javascript",
    heading: "Object-Oriented JavaScript",
    paragraphs: [
      "**An object** groups related values under names called properties.",
      "**State** is the data that describes an object right now.",
      "**A method** is a function stored as a property.",
      "**A game player** can keep a score alongside a method that awards points.",
      "**The award argument** tells the player how many points to add.",
      "**this** refers to player during the call player.award(3).",
      "**The final read** sees the score updated by the method.",
      "**Encapsulation** gives callers a method for changing related state.",
      "**Changing the scoring rule** inside award lets every caller keep using the same method.",
    ],
    code: `const player = {
  score: 4,
  award(points) { this.score += points; }
};
player.award(3);
console.log(player.score); // 7`,
    blocks: [{
      type: "flashcards",
      title: "Object-Oriented JavaScript",
      cards: [
        { question: "Which part of a player changes after a win?", answer: "Its state changes when its score increases." },
        { question: "What makes award a method?", answer: "It is a function available through a property on the player." },
        { question: "Why keep the player's actions with its score?", answer: "A caller can ask that player to update its own score." },
        { question: "Where could you add a bonus rule without editing every caller?", answer: "Inside the method that awards points." },
        { question: "What two jobs does a player object bring together?", answer: "Storing player data and running operations on that data." },
        { question: "How could you keep a score and its update logic together without an object method?", answer: "A closure can keep the score in a binding used by an update function." },
        { question: "Which JavaScript mechanism lets instances share methods written in a class?", answer: "Prototype lookup. The class defines shared methods, and new links instances to the prototype." },
      ],
    }],
  },
  {
    id: "create-objects",
    heading: "Create JavaScript Objects",
    paragraphs: [
      "**An object literal** creates an object from properties written between braces.",
      "**A property name** identifies a value such as the player's name.",
      "**Dot notation** reads or writes a named property.",
      "**A missing property** reads as undefined on this player.",
      "**player.team = \"green\"** creates an own property on this player.",
      "**A bracket lookup** such as player[\"team\"] reads the same property.",
      "**A variable key** lets the caller choose which property to read at runtime.",
      "**Object.create(null)** creates an empty object with no prototype.",
      "**Dot assignment** can add the same player data to that empty object.",
    ],
    code: `const player = { name: "Mira" };
player.team = "green";
console.log(player.name); // Mira
console.log(player.team); // green
console.log(player.score); // undefined`,
    blocks: [{
      type: "flashcards",
      title: "Create JavaScript Objects",
      cards: [
        { question: "How would you add a team after creating the player?", answer: "Assign a value to player.team." },
        { question: "What does a read of player.score return before a score exists?", answer: "It returns undefined." },
        { question: "How could you read a property whose name is in a variable called key?", answer: "Use player[key]." },
        { question: "Does Object.create(null) start with a name property?", answer: "No. Assign the name after creating the object." },
        { question: "How do an object literal, dot assignment, and Object.create differ when building a player?", answer: "A literal can supply starting properties, dot assignment adds them to an existing object, and Object.create chooses the prototype." },
        { question: "What does player.cheer() do that player.cheer alone does not?", answer: "It calls the method with player as its receiver." },
        { question: "What inheritance does Object.create(null) give the result?", answer: "None. Its prototype link is null." },
      ],
    }],
  },
  {
    id: "object-factory",
    heading: "Generate Objects Using a Function",
    paragraphs: [
      "**A factory function** returns a new object for a caller.",
      "**A parameter** supplies the data that varies between players.",
      "**A method inside the literal** creates a fresh function with each factory call.",
      "**The equality check** below compares the two function references.",
      "**The name parameter** belongs to a different call for each player.",
      "**zara.cheer()** reads the name from the call that received Zara.",
      "**Matching method bodies** can still belong to distinct function objects.",
    ],
    code: `function makePlayer(name) {
  return { name, cheer() { return "Go " + name; } };
}
const mira = makePlayer("Mira");
const zara = makePlayer("Zara");
console.log(zara.cheer()); // Go Zara
console.log(mira.cheer === zara.cheer); // false`,
    blocks: [{
      type: "flashcards",
      title: "Generate Objects Using a Function",
      cards: [
        { question: "Why does zara.cheer() remember Zara's name?", answer: "The function can read the name from the factory call that created it." },
        { question: "Do these players own the same cheer function?", answer: "Each factory call creates a separate function." },
        { question: "What work does the factory save the caller?", answer: "The caller supplies a name and gets a player with the expected properties." },
        { question: "When makePlayer(\"Mira\") runs, where does its name parameter get its value?", answer: "In the new call's execution context, name is bound to \"Mira\"." },
        { question: "How does a player factory make its result available to the caller?", answer: "It builds the object with data and methods, then returns it." },
      ],
    }],
  },
  {
    id: "prototype-chain",
    heading: "Prototype Chain",
    paragraphs: [
      "**A prototype** is an object that another object consults for missing properties.",
      "**An own property** belongs directly to the object being read.",
      "**Property lookup** checks the object before following its prototype link.",
      "**Shadowing** happens when a nearer property has the same key.",
      "**A null link** ends the search.",
      "**The first read** reaches the prototype because player has no team of its own.",
      "**Assigning player.team** creates a nearer property on player in this example.",
      "**Deleting the nearer property** exposes the original team again.",
      "**Updating a shared method** changes what existing objects find on their next lookup.",
      "**One function object** can serve every player linked to that prototype.",
    ],
    code: `const defaults = { team: "green" };
const player = Object.create(defaults);
console.log(player.team); // green
player.team = "blue";
console.log(player.team); // blue
delete player.team;
console.log(player.team); // green`,
    blocks: [{
      type: "flashcards",
      title: "Prototype Chain",
      cards: [
        { question: "A player and its prototype both have a team property. Which value does player.team read?", answer: "It reads the player's own team." },
        { question: "What if only the prototype has a team?", answer: "The lookup finds the inherited team." },
        { question: "What happens when the search reaches null without finding the key?", answer: "The property read produces undefined." },
        { question: "What will an existing player call after a prototype method is replaced?", answer: "It finds the replacement on its next lookup unless an own property hides it." },
        { question: "Why put award on a prototype shared by a thousand players?", answer: "All players can find one function instead of allocating a separate function per player." },
        { question: "How does Object.create(methods) make methods available to the result?", answer: "It sets methods as the prototype used when an own property is missing." },
      ],
    }],
  },
  {
    id: "object-create",
    heading: "Prototypes & Object.create()",
    paragraphs: [
      "**Object.create(methods)** creates an object whose prototype is methods.",
      "**The score** belongs to the individual player.",
      "**The award method** lives on the shared prototype.",
      "**The receiver** is the object before the dot in player.award().",
      "**this.score** reads the receiver's score inside award.",
      "**The lookup for award** travels from player to methods.",
      "**The write inside award** updates the player that received the call.",
      "**The final equality test** confirms that both reads found the same function.",
    ],
    code: `const methods = { award() { this.score += 1; } };
const player = Object.create(methods);
player.score = 4;
player.award();
console.log(player.score); // 5
console.log(player.award === methods.award); // true`,
    blocks: [{
      type: "flashcards",
      title: "Prototypes & Object.create()",
      cards: [
        { question: "Does Object.create(methods) copy award onto the new object?", answer: "It links the new object to methods." },
        { question: "Why does award change the player's score?", answer: "Calling player.award() makes player the receiver." },
        { question: "How can you inspect that link directly?", answer: "Object.getPrototypeOf(player) returns methods." },
        { question: "Why keep the new player in a local variable before returning it from the factory?", answer: "The factory needs to set the player's own data after creating its prototype link." },
        { question: "If a factory sets player.name and player.score, does the player also own the inherited award method?", answer: "No. It owns name and score, while its prototype owns award." },
      ],
    }],
  },
  {
    id: "own-properties",
    heading: "hasOwnProperty & Object Prototype",
    paragraphs: [
      "**Object.hasOwn** checks whether the object itself has a given key.",
      "**The in operator** also searches inherited properties.",
      "**hasOwnProperty** is a method that ordinary objects usually inherit from Object.prototype.",
      "**Object.create(null)** creates an object without inherited methods.",
      "**The lookup for color** reaches team after checking player.",
      "**Object.hasOwn(player, \"color\")** stops at player.",
      "**A property named hasOwnProperty** can hide the inherited method.",
      "**Object.prototype** has null as its own prototype.",
      "**Object.getPrototypeOf** reads the link directly.",
      "**The legacy __proto__ accessor** is inherited by many ordinary objects.",
    ],
    code: `const team = { color: "green" };
const player = Object.create(team);
player.name = "Mira";
console.log(player.hasOwnProperty("name")); // true
console.log(Object.hasOwn(player, "color")); // false
console.log("color" in player); // true`,
    blocks: [{
      type: "flashcards",
      title: "hasOwnProperty & Object Prototype",
      cards: [
        { question: "Why do the checks for color give different answers?", answer: "The player inherits color from team." },
        { question: "Where does player find hasOwnProperty in this example?", answer: "The search continues through team to Object.prototype." },
        { question: "How can you check a key on an object with a null prototype?", answer: "Call Object.hasOwn with the object and the key." },
        { question: "How can you inspect the prototype even when an object has its own property named __proto__?", answer: "Use Object.getPrototypeOf(object)." },
        { question: "What does reading a missing property return once lookup passes Object.prototype?", answer: "It returns undefined. Ordinary objects share Object.prototype, whose null prototype ends the search." },
      ],
    }],
  },
  {
    id: "arrow-this",
    heading: "Arrow Functions & this Keyword",
    paragraphs: [
      "**A regular method** receives this from the way it is called.",
      "**An arrow function** uses this from its surrounding scope.",
      "**A nested arrow** can read the player that received the outer method call.",
      "**A standalone method reference** loses the receiver supplied by the original dot call.",
      "**The call to greeting()** supplies no receiver of its own.",
      "**The arrow** keeps the receiver established by player.cheer().",
      "**cheer.call({ name: \"Zara\" })** would supply a different receiver if cheer held the method reference.",
      { text: "**A plain call to greeting** keeps the receiver captured by the nested arrow.", code: `const player = {
  name: "Mira",
  cheer() {
    const greeting = () => "Go " + this.name;
    return greeting();
  }
};
console.log(player.cheer()); // Go Mira` },
      { text: "**Borrowing a method** lets a different player supply this.", code: `const captain = {
  name: "Mira",
  cheer() { return () => this.name; }
};
const cheer = captain.cheer;
const readName = cheer.call({ name: "Zara" });
console.log(readName()); // Zara` },
      "**A plain nested call** supplies no receiver.",
      "**Strict mode** leaves this undefined in such a call.",
      "**A non-strict regular function** substitutes the global object for a missing receiver.",
      { text: "**The strict-mode helper** shows why the nested arrow is useful.", code: `const team = {
  check() {
    "use strict";
    function regular() { return this; }
    const arrow = () => this;
    console.log(regular() === undefined); // true
    console.log(arrow() === team); // true
  }
};
team.check();` },
    ],
    blocks: [{
      type: "flashcards",
      title: "Arrow Functions & this Keyword",
      cards: [
        { question: "Which call supplies this inside cheer?", answer: "The call player.cheer() supplies player." },
        { question: "Why can greeting read the player's name without a parameter?", answer: "The arrow uses the enclosing method's this." },
        { question: "Would defining cheer itself as an arrow bind it to player?", answer: "An arrow captures this from the scope around the object literal." },
        { question: "Does nesting a regular function inside a method give it the method's receiver?", answer: "No. A plain call gets its own this according to strictness." },
        { question: "What is this inside a plain call to a regular helper nested in a browser method?", answer: "In strict mode it is undefined. In non-strict mode it defaults to the global object." },
      ],
    }],
  },
  {
    id: "new-keyword",
    heading: "The new Keyword",
    paragraphs: [
      "**A constructor** is a function that can initialize a new instance.",
      "**new** creates an object before the constructor body runs.",
      "**The prototype link** normally points to the constructor's prototype object.",
      "**this** refers to the new instance during this ordinary constructor call.",
      "**An explicit object return** can replace the new instance as the result.",
      "**this.name = name** writes Mira onto the newly allocated player.",
      "**The implicit result** becomes the value assigned to player.",
      "**Object.getPrototypeOf** reads the link that new set up.",
      "**A function object** can store properties alongside its callable behavior.",
      "**Player.prototype** is an ordinary property containing the future instances' shared prototype.",
      "**Player's own prototype link** normally points to Function.prototype.",
      { text: "**A constructor function** has a different prototype link from its instances.", code: `function Badge() {}
Badge.category = "visitor";
const pass = new Badge();
console.log(Badge.category); // visitor
console.log(Object.getPrototypeOf(Badge) === Function.prototype); // true
console.log(Object.getPrototypeOf(pass) === Badge.prototype); // true` },
    ],
    code: `function Player(name) {
  this.name = name;
}
const player = new Player("Mira");
console.log(player.name); // Mira
console.log(Object.getPrototypeOf(player) === Player.prototype); // true`,
    blocks: [{
      type: "flashcards",
      title: "The new Keyword",
      cards: [
        { question: "Who provides the object that receives the name?", answer: "The new expression creates it." },
        { question: "What does this constructor return implicitly?", answer: "The instance it initialized." },
        { question: "Does returning a string replace the instance from an ordinary constructor?", answer: "A primitive return value is ignored by new." },
        { question: "How does Player.prototype differ from Object.getPrototypeOf(Player)?", answer: "Player.prototype is used for new instances. Object.getPrototypeOf(Player) follows the constructor function's own link." },
        { question: "Inside an ordinary constructor called with new, which object does this denote?", answer: "The newly created instance, already linked to the constructor's prototype." },
        { question: "How can one function both run code and hold a property?", answer: "A function is a callable object. Parentheses call it, and property access reads its stored values." },
        { question: "What is the initial prototype property of an ordinary constructor function?", answer: "An object with a constructor link back to the function. Arrow functions lack this own prototype property." },
      ],
    }],
  },
  {
    id: "refactor-user-creator",
    heading: "Refactor userCreator with new Keyword",
    paragraphs: [
      "**The userCreator factory** can delegate object creation to new.",
      "**The constructor body** assigns each user's starting score to this.score.",
      "**UserCreator.prototype** holds one award function for all instances.",
      "**Separate scores** let one user gain points independently.",
      "**The first score read** sees the write made by mira.award().",
      "**The second score read** finds Zara's original four points.",
      "**The identity test** reaches one award function from two different users.",
      "**A capitalized constructor name** signals the expected use of new by convention.",
      "**An ordinary function call** does not create an instance automatically.",
    ],
    code: `function UserCreator(score) { this.score = score; }
UserCreator.prototype.award = function () { this.score += 1; };
const mira = new UserCreator(4);
const zara = new UserCreator(4);
mira.award();
console.log(mira.score, zara.score); // 5 4
console.log(mira.award === zara.award); // true`,
    blocks: [{
      type: "flashcards",
      title: "Refactor userCreator with new Keyword",
      cards: [
        { question: "Which factory steps can you remove when using new?", answer: "You can omit the explicit object creation and the return of that object." },
        { question: "Where should award live so both users share it?", answer: "Place it on UserCreator.prototype." },
        { question: "Does sharing award also make the scores shared?", answer: "Each constructor call gives its own instance a score." },
        { question: "Does naming an ordinary function UserCreator force callers to use new?", answer: "No. Capitalization is a convention. A class constructor enforces new." },
        { question: "How do UserCreator.prototype and new UserCreator(4) use the same function differently?", answer: "The first reads a property of the function object. The second calls it as a constructor." },
        { question: "Where does this.score = score write during new UserCreator(4)?", answer: "It creates an own score property on the new user." },
        { question: "What does UserCreator.prototype contain before you add any methods?", answer: "A prototype object with a constructor property pointing back to UserCreator." },
      ],
    }],
  },
  {
    id: "class-keyword",
    heading: "The class Keyword",
    paragraphs: [
      "**class** groups the setup and methods for one kind of object.",
      "**constructor** initializes the instance during a new call.",
      "**An ordinary class method** lives on the class prototype.",
      "**Calling a class without new** throws a TypeError.",
      "**new Player(\"Zara\")** stores the name on the instance.",
      "**player.cheer()** finds its function on Player.prototype.",
      "**this.name** reads the own name from the instance during that call.",
      "**The class method syntax** installs a shared method on the prototype just as a constructor can.",
    ],
    code: `class Player {
  constructor(name) { this.name = name; }
  cheer() { return "Go " + this.name; }
}
const player = new Player("Zara");
console.log(player.cheer()); // Go Zara
console.log(Object.hasOwn(player, "cheer")); // false`,
    blocks: [{
      type: "flashcards",
      title: "The class Keyword",
      cards: [
        { question: "Which part of the class receives the argument Zara?", answer: "The constructor receives it as name." },
        { question: "Where does the instance find cheer?", answer: "It finds cheer on Player.prototype." },
        { question: "What happens if you call Player as an ordinary function?", answer: "JavaScript throws a TypeError." },
        { question: "What prototype assignment corresponds to cheer() in the class body?", answer: "In the constructor-function version, assign the method to Player.prototype.cheer." },
        { question: "What does an initial capital in a traditional constructor name signal?", answer: "By convention, call it with new." },
        { question: "If a strict ordinary constructor is called as a plain function, what happens at this.score = 0?", answer: "It throws a TypeError because this is undefined. In a non-strict plain call the write can reach the global object." },
        { question: "In what sense is a class method syntactic sugar?", answer: "Its declaration is a convenient way to install a shared function on the prototype." },
      ],
    }],
  },
  {
    id: "public-static",
    heading: "Public Static Fields",
    paragraphs: [
      "**A static field** stores a property on the class itself.",
      "**A public field** can be read by code outside the class.",
      "**Player.teamSize** reads the shared setting through the class name.",
      "**An instance** does not inherit properties from the Player constructor.",
      "**Player.teamSize = 6** would update the setting for callers reading the class.",
      "**Reading player.teamSize** searches Player.prototype after checking the instance.",
      "**A static method** supplies behavior that callers can use directly on the class.",
    ],
    code: `class Player {
  static teamSize = 5;
}
const player = new Player();
console.log(Player.teamSize); // 5
console.log(player.teamSize); // undefined`,
    blocks: [{
      type: "flashcards",
      title: "Public Static Fields",
      cards: [
        { question: "Where is teamSize stored?", answer: "It is an own property of Player." },
        { question: "Who can update this public setting?", answer: "Outside code can assign a new value to Player.teamSize." },
        { question: "Why does player.teamSize read as undefined here?", answer: "The instance's prototype chain does not contain that field." },
        { question: "How would you call a static method named describe on Player?", answer: "Call Player.describe() on the class itself." },
        { question: "How does class Player distinguish cheer() from static describe()?", answer: "It puts cheer on Player.prototype and describe on the Player constructor itself." },
      ],
    }],
  },
  {
    id: "public-instance",
    heading: "Public Instance Fields",
    paragraphs: [
      "**An instance field** is an own property on each new instance.",
      "**A field initializer** runs separately for each instance.",
      "**An array literal** in a field initializer creates a fresh list each time.",
      "**mira.badges.push** modifies the list created for Mira.",
      "**The zero length** belongs to the separate list created for Zara.",
      "**A base class field** gets its initial value before the constructor body runs.",
      "**The constructor body** can read or replace that default.",
      { text: "**A base constructor** can record the default before assigning a new status.", code: `class Booking {
  status = "waiting";
  constructor() {
    console.log(this.status); // waiting
    this.status = "confirmed";
  }
}
const booking = new Booking();
console.log(booking.status); // confirmed` },
    ],
    code: `class Player {
  badges = [];
}
const mira = new Player();
const zara = new Player();
mira.badges.push("helper");
console.log(mira.badges.join(", ")); // helper
console.log(zara.badges.length); // 0`,
    blocks: [{
      type: "flashcards",
      title: "Public Instance Fields",
      cards: [
        { question: "Why does Zara have no badges after Mira earns one?", answer: "Each player received a separate array." },
        { question: "Can outside code change mira.badges?", answer: "Yes. It is a public property." },
        { question: "Where would a single list shared on the class be declared?", answer: "Use a static field on Player." },
        { question: "What value does a base constructor first see for a field declared status = \"waiting\"?", answer: "It sees waiting because initialization precedes the constructor body." },
        { question: "What supplies a new instance's default fields?", answer: "The class records field initializers and uses them to create own properties on each instance." },
        { question: "If a new player lacks its own cheer method, where does lookup go next?", answer: "It follows the instance's prototype link to Player.prototype." },
      ],
    }],
  },
  {
    id: "private-instance",
    heading: "Private Instance Fields",
    paragraphs: [
      "**A private field** uses a name beginning with # inside its declaring class.",
      "**Each instance** holds its own private value.",
      "**A public method** can expose a controlled change to that value.",
      "**Direct access** to player.#score outside the class is a syntax error.",
      "**award()** changes the private score from zero to one.",
      "**Reading mira.score** invokes the getter that returns the private value.",
      "**A string key named \"#score\"** would be a separate public property.",
    ],
    code: `class Player {
  #score = 0;
  award() { this.#score += 1; }
  get score() { return this.#score; }
}
const mira = new Player();
mira.award();
console.log(mira.score); // 1`,
    blocks: [{
      type: "flashcards",
      title: "Private Instance Fields",
      cards: [
        { question: "Why can award change #score?", answer: "Its definition is inside the class that declares #score." },
        { question: "Why does reading mira.score work without parentheses?", answer: "The class exposes score through a public getter." },
        { question: "Would mira[\"#score\"] read the private field?", answer: "That expression looks for a separate public string key." },
        { question: "How do you declare a private score that each player owns?", answer: "Write #score = 0 in the class body. Each instance receives a separate private element." },
        { question: "What happens if code outside the class tries to read player.#score directly?", answer: "It is a SyntaxError. The class can expose controlled access through a public method." },
        { question: "Where can a shared award method live while still updating an instance's private score?", answer: "On Player.prototype. During player.award(), the method accesses the private field of that player." },
      ],
    }],
  },
  {
    id: "private-static",
    heading: "Private Static Fields",
    paragraphs: [
      "**A private static field** belongs to the class behind a private name.",
      "**Player.#joined** tracks how many players the constructor has created.",
      "**A static getter** can expose the total without exposing the field.",
      "**Run it yourself** by adding another new Player() before the final log.",
      "**The first construction** raises the shared count from zero to one.",
      "**The second construction** adds one to that same count.",
      "**Reading Player.joined** runs a getter with permission to read the private field.",
      "**A constructor guard** can enforce a limit shared by every instance.",
      "**Checking before incrementing** keeps a rejected booking out of the count.",
      { text: "**A shared count** lets the constructor refuse a second booking.", code: `class Booking {
  static #reserved = 0;
  constructor() {
    if (Booking.#reserved >= 1) throw new Error("full");
    Booking.#reserved++;
  }
}
new Booking();
try { new Booking(); } catch (error) { console.log(error.message); } // full` },
    ],
    code: `class Player {
  static #joined = 0;
  constructor() { Player.#joined += 1; }
  static get joined() { return Player.#joined; }
}
new Player();
new Player();
console.log(Player.joined); // 2`,
    blocks: [{
      type: "flashcards",
      title: "Private Static Fields",
      cards: [
        { question: "Why can every constructor call update the same total?", answer: "The field belongs to Player itself." },
        { question: "How can a caller read the total without creating another player?", answer: "Read Player.joined on the class." },
        { question: "Where would you declare a separate private total for each player?", answer: "Declare #joined as an instance field without static." },
        { question: "Why store a booking limit counter in a private static field?", answer: "Every booking uses the same count, and callers cannot reset it through a public property." },
        { question: "Why can a constructor update a private static total while using this for an individual booking?", answer: "The private static field belongs to the class. During construction, this identifies the new booking." },
        { question: "What changes when you call a class directly instead of constructing it with new?", answer: "A direct call throws a TypeError. Construction creates an instance linked to the class prototype." },
        { question: "Can an instance inherit a private static field through ordinary prototype lookup?", answer: "No. Prototype lookup delegates ordinary property reads; the private static field belongs to the declaring class." },
      ],
    }],
  },
  {
    id: "quick-check",
    heading: "Quick check",
    paragraphs: ["**Choose** where to put an award method that every player can use on its own score."],
    blocks: [{ type: "quiz", question: "Which declaration lets each player call player.award() using a shared function?", answers: [
      { text: "An ordinary method in the Player class body.", correct: true, explanation: "Every instance finds the same method on Player.prototype." },
      { text: "A static method on Player.", correct: false, explanation: "A static method is called through the class." },
      { text: "An arrow function created in an instance field.", correct: false, explanation: "That initializer creates a separate function for each player." },
    ] }],
  },
  {
    id: "remember",
    heading: "Remember",
    paragraphs: [
      "**Prototype lookup** supplies properties an instance does not own.",
      "**An ordinary method call** gets its receiver from the call expression.",
      "**Static fields** store class-wide data.",
      "**Private names** restrict direct access to the declaring class body.",
    ],
  },
];
