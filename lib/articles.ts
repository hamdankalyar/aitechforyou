import { gitCourseArticles } from "@/topics/git/content/git-course-articles";
import { javascriptIntroductionSections } from "@/topics/javascript/content/javascript-introduction-article";
import { javascriptConsoleLogSections } from "@/topics/javascript/content/javascript-console-log-article";
import { javascriptDeclarationsSections } from "@/topics/javascript/content/javascript-declarations-article";
import { javascriptPrimitivesSections } from "@/topics/javascript/content/javascript-primitives-article";
import { javascriptStringsSections } from "@/topics/javascript/content/javascript-strings-article";
import { javascriptSymbolSections } from "@/topics/javascript/content/javascript-symbol-article";
import { javascriptOperatorPrecedenceSections } from "@/topics/javascript/content/javascript-operator-precedence-article";
import { javascriptEqualityOperatorsSections } from "@/topics/javascript/content/javascript-equality-operators-article";
import { javascriptConditionsTernarySections } from "@/topics/javascript/content/javascript-conditions-ternary-article";
import { javascriptObjectsSections } from "@/topics/javascript/content/javascript-objects-article";
import { javascriptArraysSections } from "@/topics/javascript/content/javascript-arrays-article";
import { javascriptImmutableMutableSections } from "@/topics/javascript/content/javascript-immutable-vs-mutable-article";
import { javascriptFunctionsSections } from "@/topics/javascript/content/javascript-functions-article";
import { javascriptPrinciplesSections } from "@/topics/javascript/content/javascript-principles-article";
import { javascriptGeneralizingFunctionsSections } from "@/topics/javascript/content/javascript-generalizing-functions-article";
import { javascriptClassesPrototypesSections } from "@/topics/javascript/content/javascript-classes-prototypes-article";
import { javascriptAsyncEventLoopSections } from "@/topics/javascript/content/javascript-asynchronous-event-loop-article";
import { javascriptTypeCoercionSections } from "@/topics/javascript/content/javascript-type-coercion-metaprogramming-article";
import { javascriptClosureSections } from "@/topics/javascript/content/javascript-closure-article";
import { javascriptArrowFunctionsSections } from "@/topics/javascript/content/javascript-arrow-functions-article";
import { javascriptScopeSections } from "@/topics/javascript/content/javascript-scope-article";
import { javascriptEventsSections } from "@/topics/javascript/content/javascript-events-article";
import { javascriptLoopsSections } from "@/topics/javascript/content/javascript-loops-article";
import { javascriptLoopObjectsSections } from "@/topics/javascript/content/javascript-loop-objects-article";
import { javascriptForInSections } from "@/topics/javascript/content/javascript-for-in-article";
import { javascriptMapFilterReduceSections } from "@/topics/javascript/content/javascript-map-filter-reduce-article";
import { javascriptSpreadRestSections } from "@/topics/javascript/content/javascript-spread-rest-article";
import { javascriptDestructuringSections } from "@/topics/javascript/content/javascript-destructuring-article";
import { javascriptAsynchronousSections } from "@/topics/javascript/content/javascript-asynchronous-article";
import { javascriptEventLoopSections } from "@/topics/javascript/content/javascript-event-loop-article";
import { javascriptErrorHandlingSections } from "@/topics/javascript/content/javascript-error-handling-article";
import { javascriptModulesSections } from "@/topics/javascript/content/javascript-modules-article";
import { reactNativeProjectSetupSections } from "@/topics/react-native/content/react-native-project-setup-article";
import { reactNativeExpoGoSections } from "@/topics/react-native/content/react-native-expo-go-article";
import { reactNativeFrameworksOverviewSections } from "@/topics/react-native/content/react-native-frameworks-overview-article";
import { reactNativeLintingFormattingSections } from "@/topics/react-native/content/react-native-linting-formatting-article";
import { reactNativeViewTextStylingSections } from "@/topics/react-native/content/react-native-view-text-styling-article";
import { reactNativePressableTouchableAlertSections } from "@/topics/react-native/content/react-native-pressable-touchable-alert-article";
import { reactNativeReusableComponentsPropsSections } from "@/topics/react-native/content/react-native-reusable-components-props-article";
import { reactNativeConditionalStylingSections } from "@/topics/react-native/content/react-native-conditional-styling-article";
import { reactNativeIconsSections } from "@/topics/react-native/content/react-native-icons-article";
import { reactNativeExpoRouterSections } from "@/topics/react-native/content/react-native-expo-router-article";
import { reactNativeScreenNavigationSections } from "@/topics/react-native/content/react-native-screen-navigation-article";
import { reactNativeModalTabsNavigationSections } from "@/topics/react-native/content/react-native-modal-tabs-navigation-article";
import { reactNativeNestedNavigatorsSections } from "@/topics/react-native/content/react-native-nested-navigators-article";
import { reactNativeTextInputShoppingListSections } from "@/topics/react-native/content/react-native-text-input-shopping-list-article";
import { reactNativeScrollViewFlatListSections } from "@/topics/react-native/content/react-native-scrollview-flatlist-article";
import { reactNativeAsyncStorageSections } from "@/topics/react-native/content/react-native-async-storage-article";
import { reactNativeLayoutAnimationSections } from "@/topics/react-native/content/react-native-layout-animation-article";
import { reactNativeHapticsSections } from "@/topics/react-native/content/react-native-haptics-article";
import { reactNativeNotificationPermissionsSections } from "@/topics/react-native/content/react-native-notification-permissions-article";
import { reactNativeSchedulingNotificationsSections } from "@/topics/react-native/content/react-native-scheduling-notifications-article";
import { reactNativeCountdownTimerSections } from "@/topics/react-native/content/react-native-countdown-timer-article";
import { aiForEveryoneArticles } from "@/topics/ai/content/ai-for-everyone";
import { aiGenerativeAgenticSections } from "@/topics/ai/content/ai-generative-agentic-guide";
import { electronIntroductionSections } from "@/topics/electron/content/electron-introduction-article";
import { electronProcessModelSections } from "@/topics/electron/content/electron-process-model-article";
import { electronSmallestAppSections } from "@/topics/electron/content/electron-smallest-app-article";
import { electronForgeFirstAppSections } from "@/topics/electron/content/electron-forge-first-app-article";
import { electronFileDialogsSections } from "@/topics/electron/content/electron-file-dialogs-article";
import { electronMainToRendererSections } from "@/topics/electron/content/electron-main-to-renderer-article";
import { pythonArticles } from "@/topics/python/content/python-articles";

export type ArticleBlock =
  | { type: "variables-playground" }
  | { type: "reference-memory-diagrams" }
  | { type: "single-reference-memory-diagram" }
  | { type: "primitive-memory-diagram" }
  | { type: "reassignment-memory-diagram" }
  | { type: "object-mutation-diagram" }
  | { type: "array-mutation-diagram" }
  | { type: "reduce-diagram" }
  | { type: "event-loop-trace" }
  | { type: "execution-context-trace"; example?: "copy-array" | "callback-array" | "arrow-map" | "closure" | "closure-inside" | "closure-returned" }
  | { type: "call-stack-trace" }
  | { type: "package-manager-architecture" }
  | { type: "electron-runtime-diagram" }
  | { type: "electron-process-diagram" }
  | { type: "electron-startup-diagram" }
  | { type: "electron-lifecycle-playground" }
  | { type: "electron-startup-playground" }
  | { type: "timeline" }
  | { type: "save-commit-comparison" }
  | { type: "config-playground" }
  | { type: "commit-playground" }
  | { type: "inspection-playground" }
  | { type: "ignore-playground" }
  | { type: "branch-playground" }
  | { type: "merge-playground" }
  | { type: "conflict-playground" }
  | { type: "remote-playground" }
  | { type: "push-playground" }
  | { type: "fork-playground" }
  | { type: "stash-playground" }
  | { type: "bullets"; items: { label: string; text: string }[] }
  | { type: "link"; text: string; href: string }
  | { type: "table"; caption: string; columns: string[]; rows: string[][] }
  | { type: "details"; title: string; icon?: "info"; paragraphs: ArticleSection["paragraphs"]; sections?: Pick<ArticleSection, "heading" | "paragraphs">[]; code?: string; commands?: { command: string; explanation: string; output?: string }[] }
  | { type: "callout"; title: string; text: string }
  | { type: "figure"; caption: string }
  | { type: "command"; command: string; explanation?: string; output?: string; label?: string; highlightLines?: number[] }
  | { type: "quiz"; question: string; answers: { text: string; explanation: string; correct: boolean }[] }
  | { type: "flashcards"; title: string; cards: { question: string; answer: string; code?: string; codeLabel?: string }[] }
  | { type: "quiz-mode"; title: string; questions: { question: string; answers: { text: string; explanation: string; correct: boolean }[] }[] }
  | { type: "recap"; items: string[] };

export type ArticleSection = {
  id?: string;
  heading: string;
  paragraphs: (string | { text: string; bullets?: string[]; code?: string; page?: boolean; module?: boolean; moduleFiles?: Record<string, string>; block?: ArticleBlock; info?: Extract<ArticleBlock, { type: "details" }> })[];
  code?: string;
  /** Run `code` inside a visible demo page so clicks and other events reach it. */
  page?: boolean;
  module?: boolean;
  moduleFiles?: Record<string, string>;
  blocks?: ArticleBlock[];
};

export const javascriptCategories = ["Basic", "Advanced", "Functions", "Mental Model", "Interviews", "Performance", "OOP"] as const;
export const javascriptMentalModelCategories = ["Principles of JavaScript", "Callbacks and higher order functions", "Closure", "Type Coercion & Metaprogramming", "Asynchronous JavaScript & the Event Loop", "Classes & Prototypes (OOP)"] as const;
export const reactNativeCategories = ["Basics", "Components", "Styling", "Navigation", "State", "Device", "Performance"] as const;
export const electronCategories = ["Basics", "Processes", "Files", "Frameworks", "Desktop", "Native"] as const;

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  featured?: boolean;
  accent: "coral" | "blue" | "lime" | "yellow";
  number: string;
  shortLesson?: { title: string; href: string };
  series?: {
    title: string;
    order: number;
    practiceTime: string;
    hideSectionNumbers?: boolean;
    nextTitle: string;
    nextDescription: string;
    exercise: { id: string; label: string };
    illustration: "snapshots" | "config" | "staging" | "inspection" | "ignore" | "branches" | "merge" | "conflict" | "remotes" | "push" | "fork" | "stash" | "ai-evolution" | { line: string; value: string; notes: [string, string] };
  };
  sources?: { title: string; url: string }[];
  sections: ArticleSection[];
} & (
  | { topic: "JavaScript"; category: Exclude<(typeof javascriptCategories)[number], "Mental Model"> | (typeof javascriptMentalModelCategories)[number] }
  | { topic: "React Native"; category: (typeof reactNativeCategories)[number] }
  | { topic: "Electron"; category: (typeof electronCategories)[number] }
  | { topic: "AI for Everyone"; category?: never; moduleNumber: number; lectureUrl: string }
  | { topic: "Python"; category?: never; parentSlug?: string }
  | { topic: "Git" | "AI"; category?: never }
);

export const articles: Article[] = [
  ...gitCourseArticles,
  {
    slug: "react-native-project-setup",
    title: "React Native project setup and dependency architecture",
    excerpt: "See why native iOS and Android tooling affects the package manager choice, then create and run a blank Expo app.",
    topic: "React Native",
    category: "Basics",
    date: "Sep 21, 2026",
    readTime: "8 min read",
    accent: "lime",
    number: "44",
    series: {
      title: "React Native, made visible",
      order: 1,
      practiceTime: "5 min to set up",
      nextTitle: "Run a React Native app with Expo Go",
      nextDescription: "Start the JavaScript side, use Expo Go for the native app side, and connect them with the QR code.",
      exercise: { id: "create-the-project", label: "Create the project" },
      illustration: { line: "npx create-expo-app", value: "taskly", notes: ["One command.", "A mobile project."] },
    },
    sections: reactNativeProjectSetupSections,
    sources: [
      { title: "DailyList implementation · branch 01-02-03", url: "https://github.com/hamdankalyar/dailylist/tree/01-02-03" },
      { title: "Kadi Kraman · React Native project setup lesson", url: "https://master.dev/courses/react-native-v3/react-native-project-setup/" },
      { title: "Kadi Kraman · New project", url: "https://kadikraman.github.io/react-native-v3-course/docs/new-project/" },
      { title: "Expo · create-expo-app reference", url: "https://docs.expo.dev/more/create-expo/" },
      { title: "Expo · Autolinking native modules", url: "https://docs.expo.dev/modules/autolinking/" },
      { title: "Expo · Package managers and isolated dependencies", url: "https://docs.expo.dev/guides/monorepos/" },
      { title: "Yarn · Plug'n'Play and node_modules", url: "https://yarnpkg.com/features/pnp" },
      { title: "Node.js · Release status", url: "https://nodejs.org/en/about/previous-releases" },
    ],
  },
  {
    slug: "react-native-expo-go",
    title: "Run a React Native app with Expo Go",
    excerpt: "Start the JavaScript side, use Expo Go for the native app side, and fix local network connection problems.",
    topic: "React Native",
    category: "Basics",
    date: "Sep 21, 2026",
    readTime: "7 min read",
    accent: "lime",
    number: "45",
    series: {
      title: "React Native, made visible",
      order: 2,
      practiceTime: "5 min to run",
      nextTitle: "Why React Native apps use a framework",
      nextDescription: "See what React Native provides, what frameworks add, and where Expo Go fits inside Expo.",
      exercise: { id: "start-javascript-side", label: "Start the app" },
      illustration: { line: "npx expo start", value: "Expo Go", notes: ["JavaScript side.", "Native app side."] },
    },
    sections: reactNativeExpoGoSections,
    sources: [
      { title: "DailyList implementation · branch 01-02-03", url: "https://github.com/hamdankalyar/dailylist/tree/01-02-03" },
    ],
  },
  {
    slug: "react-native-frameworks-overview",
    title: "Why React Native apps use a framework",
    excerpt: "See what React Native provides, what frameworks add, and why the course uses Expo Go for learning.",
    topic: "React Native",
    category: "Basics",
    date: "Sep 21, 2026",
    readTime: "6 min read",
    accent: "lime",
    number: "46",
    series: {
      title: "React Native, made visible",
      order: 3,
      practiceTime: "4 min to read",
      nextTitle: "Set up linting and formatting",
      nextDescription: "Use the built-in Expo lint command, connect Prettier to ESLint, and fix formatting errors automatically.",
      exercise: { id: "use-expo-go", label: "Understand Expo Go" },
      illustration: { line: "React Native", value: "Expo", notes: ["Native foundation.", "Framework tools."] },
    },
    sections: reactNativeFrameworksOverviewSections,
    sources: [
      { title: "DailyList implementation · branch 01-02-03", url: "https://github.com/hamdankalyar/dailylist/tree/01-02-03" },
      { title: "Kadi Kraman · React Native frameworks overview", url: "https://master.dev/courses/react-native-v3/react-native-frameworks-overview/" },
      { title: "React Native · React Native Framework RFC", url: "https://github.com/react-native-community/discussions-and-proposals/blob/main/proposals/0759-react-native-frameworks.md" },
    ],
  },
  {
    slug: "react-native-linting-formatting",
    title: "Set up linting and formatting",
    excerpt: "Use Expo's lint command, connect Prettier to ESLint, and fix formatting errors automatically.",
    topic: "React Native",
    category: "Basics",
    date: "Sep 21, 2026",
    readTime: "3 min read",
    accent: "lime",
    number: "47",
    series: {
      title: "React Native, made visible",
      order: 4,
      practiceTime: "3 min to set up",
      nextTitle: "More React Native lessons",
      nextDescription: "More lessons are in preparation.",
      exercise: { id: "set-up-linting", label: "Set up linting" },
      illustration: { line: "npx expo lint", value: "--fix", notes: ["Check the code.", "Fix on save."] },
    },
    sections: reactNativeLintingFormattingSections,
    sources: [
      { title: "DailyList implementation · branch 04-react-native-linting-formatting", url: "https://github.com/hamdankalyar/dailylist/tree/04-react-native-linting-formatting" },
      { title: "Kadi Kraman · Setup linting and formatting", url: "https://master.dev/courses/react-native-v3/setup-linting-and-formatting/" },
      { title: "React Native v3 course · Linting", url: "https://kadikraman.github.io/react-native-v3-course/docs/linting/" },
    ],
  },
  {
    slug: "react-native-view-text-styling",
    title: "View, Text, and built-in styles",
    excerpt: "Learn how View and Text behave, how conditional rendering can expose text values, and how built-in React Native styles work.",
    topic: "React Native",
    category: "Components",
    date: "Sep 21, 2026",
    readTime: "7 min read",
    accent: "lime",
    number: "48",
    series: {
      title: "React Native, made visible",
      order: 5,
      practiceTime: "5 min to read",
      nextTitle: "Pressable, TouchableOpacity, and Alert",
      nextDescription: "Compare React Native button components, style press feedback, and open a platform-specific confirmation alert.",
      exercise: { id: "use-view", label: "Learn the components" },
      illustration: { line: "<View><Text>", value: "UI", notes: ["Views contain.", "Text renders."] },
    },
    sections: reactNativeViewTextStylingSections,
    sources: [
      { title: "DailyList implementation · branch 05-react-native-view-text-styling", url: "https://github.com/hamdankalyar/dailylist/tree/05-react-native-view-text-styling" },
    ],
  },
  {
    slug: "react-native-pressable-touchable-alert",
    title: "Pressable, TouchableOpacity, and Alert",
    excerpt: "Compare React Native button components, style press feedback, and open a platform-specific confirmation alert.",
    topic: "React Native",
    category: "Components",
    date: "Sep 22, 2026",
    readTime: "7 min read",
    accent: "lime",
    number: "49",
    series: {
      title: "React Native, made visible",
      order: 6,
      practiceTime: "5 min to read",
      nextTitle: "Reusable components, typed props, and StyleSheet utilities",
      nextDescription: "Split UI into reusable components, pass typed props, and understand what StyleSheet.create does.",
      exercise: { id: "choose-a-button-component", label: "Compare the components" },
      illustration: { line: "<TouchableOpacity>", value: "Press", notes: ["Wrap content.", "Handle presses."] },
    },
    sections: reactNativePressableTouchableAlertSections,
    sources: [
      { title: "DailyList implementation · branch 06-react-native-pressable-touchable-alert", url: "https://github.com/hamdankalyar/dailylist/tree/06-react-native-pressable-touchable-alert" },
    ],
  },
  {
    slug: "react-native-reusable-components-props",
    title: "Reusable components, typed props, and StyleSheet utilities",
    excerpt: "Split UI into reusable components, pass required typed props, and understand what StyleSheet.create does.",
    topic: "React Native",
    category: "Components",
    date: "Sep 22, 2026",
    readTime: "7 min read",
    accent: "lime",
    number: "50",
    series: {
      title: "React Native, made visible",
      order: 7,
      practiceTime: "5 min to read",
      nextTitle: "Conditional styling for a component",
      nextDescription: "Use a style array to change how a shopping list item looks when it is completed.",
      exercise: { id: "understand-components", label: "Learn reusable components" },
      illustration: { line: "<Item name=...>", value: "Props", notes: ["Pass data in.", "Reuse the UI."] },
    },
    sections: reactNativeReusableComponentsPropsSections,
    sources: [
      { title: "DailyList implementation · branch 07-react-native-reusable-components-props", url: "https://github.com/hamdankalyar/dailylist/tree/07-react-native-reusable-components-props" },
    ],
  },
  {
    slug: "react-native-conditional-styling",
    title: "Conditional styling for a component",
    excerpt: "Use an optional Boolean prop and a style array to show a completed shopping list item.",
    topic: "React Native",
    category: "Components",
    date: "Sep 26, 2026",
    readTime: "4 min read",
    accent: "lime",
    number: "51",
    series: {
      title: "React Native, made visible",
      order: 8,
      practiceTime: "3 min to style",
      nextTitle: "Icons in React Native",
      nextDescription: "Learn about Expo vector icons, SVGs, and Expo Go.",
      exercise: { id: "conditional-styles", label: "See conditional styles" },
      illustration: { line: "isCompleted", value: "Done", notes: ["Gray the item.", "Cross out text."] },
    },
    sections: reactNativeConditionalStylingSections,
    sources: [
      { title: "DailyList implementation · branch 08-react-native-conditional-styling", url: "https://github.com/hamdankalyar/dailylist/tree/08-react-native-conditional-styling" },
    ],
  },
  {
    slug: "react-native-icons",
    title: "Icons in React Native",
    excerpt: "Learn about Expo vector icons, SVGs, and Expo Go.",
    topic: "React Native",
    category: "Components",
    date: "Sep 26, 2026",
    readTime: "4 min read",
    accent: "lime",
    number: "52",
    series: {
      title: "React Native, made visible",
      order: 9,
      practiceTime: "3 min to read",
      nextTitle: "More React Native components",
      nextDescription: "More component lessons are in preparation.",
      exercise: { id: "use-svgs-sparingly", label: "Understand SVG use" },
      illustration: { line: "@expo/vector-icons", value: "Icons", notes: ["Convenient library.", "Included in Expo Go."] },
    },
    sections: reactNativeIconsSections,
    sources: [
      { title: "DailyList implementation · branch 09-react-native-icons", url: "https://github.com/hamdankalyar/dailylist/tree/09-react-native-icons" },
    ],
  },
  {
    slug: "react-native-expo-router",
    title: "Navigation with Expo Router",
    excerpt: "Use file system-based routing, configure the app entry point, and add a stack layout with a custom screen title.",
    topic: "React Native",
    category: "Navigation",
    date: "Sep 26, 2026",
    readTime: "7 min read",
    accent: "lime",
    number: "53",
    series: {
      title: "React Native, made visible",
      order: 10,
      practiceTime: "7 min to read",
      nextTitle: "More React Native navigation",
      nextDescription: "More navigation lessons are in preparation.",
      exercise: { id: "understand-app-entry", label: "Set up Expo Router" },
      illustration: { line: "app/_layout.tsx", value: "Stack", notes: ["File names define screens.", "Layouts arrange screens."] },
    },
    sections: reactNativeExpoRouterSections,
    sources: [
      { title: "DailyList implementation · branch 10-react-native-expo-router", url: "https://github.com/hamdankalyar/dailylist/tree/10-react-native-expo-router" },
      { title: "Expo documentation: Linking into your app", url: "https://docs.expo.dev/linking/into-your-app/" },
      { title: "Expo overview: Linking", url: "https://docs.expo.dev/linking/overview/" },
      { title: "Expo explanation: Universal links and app links", url: "https://expo.dev/blog/universal-and-app-links" },
    ],
  },
  {
    slug: "react-native-screen-navigation",
    title: "Stack navigation, links, and router methods",
    excerpt: "Navigate between screens with Link, useRouter, and header buttons, and see how navigate, push, and replace affect the stack.",
    topic: "React Native",
    category: "Navigation",
    date: "Sep 26, 2026",
    readTime: "4 min read",
    accent: "lime",
    number: "54",
    series: {
      title: "React Native, made visible",
      order: 11,
      practiceTime: "4 min to read",
      nextTitle: "More React Native navigation",
      nextDescription: "More navigation lessons are in preparation.",
      exercise: { id: "navigate-with-link", label: "Navigate with Link" },
      illustration: { line: "Link · useRouter", value: "Stack", notes: ["New screens on top.", "Go back to the previous screen."] },
    },
    sections: reactNativeScreenNavigationSections,
    sources: [
      { title: "DailyList implementation · snapshot at commit aef18ca", url: "https://github.com/hamdankalyar/dailylist/tree/aef18ca4cf526cafc8316139ec65e7900638d0c2" },
    ],
  },
  {
    slug: "react-native-modal-tabs-navigation",
    title: "Modal navigation and bottom tabs",
    excerpt: "Understand stacks, modal placement, bottom tabs, and shared colors for tab text and icons.",
    topic: "React Native",
    category: "Navigation",
    date: "Sep 27, 2026",
    readTime: "3 min read",
    accent: "lime",
    number: "55",
    series: {
      title: "React Native, made visible",
      order: 12,
      practiceTime: "3 min to read",
      nextTitle: "More React Native navigation",
      nextDescription: "More navigation lessons are in preparation.",
      exercise: { id: "navigation-types", label: "Understand navigation" },
      illustration: { line: "Stack → Tabs", value: "Tabs", notes: ["Navigate between screens.", "Share icon colors."] },
    },
    sections: reactNativeModalTabsNavigationSections,
  },
  {
    slug: "react-native-nested-navigators",
    title: "Nested navigators and header buttons",
    excerpt: "Understand a nested counter stack, its screen paths, and a history header button with a larger touchable area.",
    topic: "React Native",
    category: "Navigation",
    date: "Sep 27, 2026",
    readTime: "5 min read",
    accent: "lime",
    number: "56",
    series: {
      title: "React Native, made visible",
      order: 13,
      practiceTime: "5 min to read",
      nextTitle: "More React Native lessons",
      nextDescription: "More lessons are in preparation.",
      exercise: { id: "example-structure", label: "See the example" },
      illustration: { line: "counter → history", value: "Stack", notes: ["Keep the inner header.", "Increase the touchable area."] },
    },
    sections: reactNativeNestedNavigatorsSections,
    sources: [
      { title: "Nested navigators · Transcript", url: "https://master.dev/courses/react-native-v3/nested-navigators/" },
    ],
  },
  {
    slug: "react-native-text-input-shopping-list",
    title: "TextInput and component state",
    excerpt: "Understand TextInput properties, controlled inputs, keyboard submission, and storing values and arrays with useState.",
    topic: "React Native",
    category: "State",
    date: "Oct 1, 2026",
    readTime: "5 min read",
    accent: "lime",
    number: "57",
    series: {
      title: "React Native, made visible",
      order: 14,
      practiceTime: "5 min to read",
      nextTitle: "More React Native lessons",
      nextDescription: "More lessons are in preparation.",
      exercise: { id: "control-the-input", label: "Store the input value" },
      illustration: { line: "onChangeText={setValue}", value: "TextInput", notes: ["Store typed text.", "Submit with done."] },
    },
    sections: reactNativeTextInputShoppingListSections,
  },
  {
    slug: "react-native-scrollview-flatlist",
    title: "ScrollView and FlatList",
    excerpt: "Understand explicit scrolling, content spacing, optimized item rendering, sticky headers, and empty lists.",
    topic: "React Native",
    category: "Performance",
    date: "Oct 1, 2026",
    readTime: "5 min read",
    accent: "lime",
    number: "58",
    series: {
      title: "React Native, made visible",
      order: 15,
      practiceTime: "5 min to read",
      nextTitle: "More React Native lessons",
      nextDescription: "More lessons are in preparation.",
      exercise: { id: "data-and-render-item", label: "Understand list rendering" },
      illustration: { line: "data + renderItem", value: "FlatList", notes: ["Render visible items.", "Keep the header sticky."] },
    },
    sections: reactNativeScrollViewFlatListSections,
  },
  {
    slug: "react-native-async-storage",
    title: "Persistent data with AsyncStorage",
    excerpt: "Understand storage keys, JSON serialization, initial loading with useEffect, and saving changes across app launches.",
    topic: "React Native",
    category: "Device",
    date: "Oct 3, 2026",
    readTime: "5 min read",
    accent: "lime",
    number: "59",
    series: {
      title: "React Native, made visible",
      order: 16,
      practiceTime: "5 min to read",
      nextTitle: "More React Native lessons",
      nextDescription: "More lessons are in preparation.",
      exercise: { id: "state-and-persistence", label: "Understand persistence" },
      illustration: { line: "AsyncStorage.setItem", value: "Persist", notes: ["Save the list.", "Restore it on launch."] },
    },
    sections: reactNativeAsyncStorageSections,
  },
  {
    slug: "react-native-layout-animation",
    title: "Layout animation",
    excerpt: "Understand LayoutAnimation, the easeInEaseOut preset, batched UI updates, and the options discussed for custom animations.",
    topic: "React Native",
    category: "Styling",
    date: "Oct 3, 2026",
    readTime: "2 min read",
    accent: "lime",
    number: "60",
    series: {
      title: "React Native, made visible",
      order: 17,
      practiceTime: "2 min to read",
      nextTitle: "More React Native lessons",
      nextDescription: "More lessons are in preparation.",
      exercise: { id: "configure-next", label: "Understand the next UI update" },
      illustration: { line: "LayoutAnimation.configureNext", value: "Animate", notes: ["Configure the next update.", "Use a built-in preset."] },
    },
    sections: reactNativeLayoutAnimationSections,
  },
  {
    slug: "react-native-haptics",
    title: "Haptics and haptic feedback",
    excerpt: "Understand vibration presets, medium impact, success notifications, and choosing feedback from an item's previous completion state.",
    topic: "React Native",
    category: "Device",
    date: "Oct 3, 2026",
    readTime: "3 min read",
    accent: "lime",
    number: "61",
    series: {
      title: "React Native, made visible",
      order: 18,
      practiceTime: "3 min to read",
      nextTitle: "More React Native lessons",
      nextDescription: "More lessons are in preparation.",
      exercise: { id: "previous-completion-state", label: "Understand the feedback choice" },
      illustration: { line: "Haptics.impactAsync", value: "Haptics", notes: ["Medium impact.", "Success notification."] },
    },
    sections: reactNativeHapticsSections,
    sources: [
      { title: "Haptics · Transcript", url: "https://master.dev/courses/react-native-v3/haptics/" },
    ],
  },
  {
    slug: "react-native-notification-permissions",
    title: "Push notifications and notification permissions",
    excerpt: "Understand remote and local notifications, native permission statuses, Android notification channels, and permission checks on a physical device.",
    topic: "React Native",
    category: "Device",
    date: "Oct 3, 2026",
    readTime: "4 min read",
    accent: "lime",
    number: "62",
    series: {
      title: "React Native, made visible",
      order: 19,
      practiceTime: "4 min to read",
      nextTitle: "More React Native lessons",
      nextDescription: "More lessons are in preparation.",
      exercise: { id: "native-permissions", label: "Understand notification permission" },
      illustration: { line: "registerForPushNotificationsAsync()", value: "Permission", notes: ["Check the current status.", "Ask before sending."] },
    },
    sections: reactNativeNotificationPermissionsSections,
  },
  {
    slug: "react-native-scheduling-notifications",
    title: "Scheduling notifications and protecting API keys",
    excerpt: "Understand local notification content, scheduling triggers, foreground behavior, bundled Firebase configuration, and server-held API keys.",
    topic: "React Native",
    category: "Device",
    date: "Oct 3, 2026",
    readTime: "5 min read",
    accent: "lime",
    number: "63",
    series: {
      title: "React Native, made visible",
      order: 20,
      practiceTime: "5 min to read",
      nextTitle: "More React Native lessons",
      nextDescription: "More lessons are in preparation.",
      exercise: { id: "notification-content-and-triggers", label: "Understand scheduling" },
      illustration: { line: "Notifications.scheduleNotificationAsync", value: "Schedule", notes: ["Set the content.", "Choose the trigger."] },
    },
    sections: reactNativeSchedulingNotificationsSections,
  },
  {
    slug: "react-native-countdown-timer",
    title: "Countdown timers, persistence, and completion history",
    excerpt: "Understand countdown state, saved history, reminder cancellation, loading indicators, and completion feedback with haptics and confetti.",
    topic: "React Native",
    category: "State",
    date: "Oct 3, 2026",
    readTime: "15 min read",
    accent: "lime",
    number: "64",
    series: {
      title: "React Native, made visible",
      order: 21,
      practiceTime: "15 min to read",
      nextTitle: "More React Native lessons",
      nextDescription: "More lessons are in preparation.",
      exercise: { id: "remaining-and-overdue-time", label: "Understand timer status" },
      illustration: { line: "intervalToDuration({ start, end })", value: "Countdown", notes: ["Time until the deadline.", "Time overdue afterward."] },
    },
    sections: reactNativeCountdownTimerSections,
    sources: [
      { title: "Creating a timer · Supplied transcript", url: "https://master.dev/courses/react-native-v3/creating-a-timer/" },
      { title: "Tracking countdown and overdue time · Supplied transcript", url: "https://master.dev/courses/react-native-v3/tracking-countdown-overdue-time/" },
      { title: "Countdown timer UI · Supplied transcript", url: "https://master.dev/courses/react-native-v3/countdown-timer-ui/" },
      { title: "Storing timer history · Supplied transcript", url: "https://master.dev/courses/react-native-v3/storing-timer-history/" },
    ],
  },
  {
    slug: "javascript-introduction",
    title: "What JavaScript is",
    excerpt: "Meet the language of the web, run your first line, and learn how to read the code boxes in this course.",
    topic: "JavaScript",
    category: "Basic",
    date: "Sep 11, 2026",
    readTime: "3 min read",
    accent: "yellow",
    number: "09",
    series: {
      title: "JavaScript, made visible", order: 1, practiceTime: "1 min to explore",
      nextTitle: "console.log",
      nextDescription: "Print text, numbers, and several things at once. The tool you will use in every lesson.",
      exercise: { id: "your-first-line", label: "Run your first line" }, illustration: { line: '<script src="app.js">', value: "JS", notes: ["A language.", "The browser runs it."] },
    },
    sections: javascriptIntroductionSections,
    sources: [
      { title: "MDN · What is JavaScript?", url: "https://developer.mozilla.org/en-US/docs/Learn/JavaScript/First_steps/What_is_JavaScript" },
    ],
  },
  {
    slug: "generative-ai-vs-agentic-ai",
    title: "Generative AI vs. Agentic AI",
    excerpt: "See how an AI system grows from generating an answer to retrieving knowledge, taking action, and adapting toward a goal.",
    topic: "AI",
    date: "Sep 11, 2026",
    readTime: "6 min read",
    accent: "blue",
    number: "08",
    series: {
      title: "AI systems, made visible", order: 1, practiceTime: "2 min to compare",
      nextTitle: "How an AI agent plans and uses tools",
      nextDescription: "Next, we’ll open the agent loop and see how planning, tool calls, observations, and stopping rules work together.",
      exercise: { id: "compare-the-levels", label: "Compare the four levels" }, illustration: "ai-evolution",
    },
    sections: aiGenerativeAgenticSections,
  },
  {
    slug: "javascript-console-log",
    title: "console.log",
    excerpt: "Print text, numbers, and several values at once, write comments, and read your first error message.",
    topic: "JavaScript",
    category: "Basic",
    date: "Sep 11, 2026",
    readTime: "4 min read",
    accent: "yellow",
    number: "10",
    series: {
      title: "JavaScript, made visible", order: 2, practiceTime: "1 min to explore",
      nextTitle: "let, var, and const",
      nextDescription: "Give a value a name, change it later, or lock it in place.",
      exercise: { id: "try-it-yourself", label: "Run the example" }, illustration: { line: 'console.log("Hello")', value: "Hello", notes: ["You print it.", "The console shows it."] },
    },
    sections: javascriptConsoleLogSections,
    sources: [
      { title: "MDN · console.log()", url: "https://developer.mozilla.org/en-US/docs/Web/API/console/log_static" },
    ],
  },
  {
    slug: "javascript-var-let-const",
    title: "let, var, and const",
    excerpt: "A variable is a name for a value. Learn the three keywords that create one, and which to use.",
    topic: "JavaScript",
    category: "Basic",
    date: "Sep 11, 2026",
    readTime: "5 min read",
    accent: "yellow",
    number: "11",
    series: {
      title: "JavaScript, made visible", order: 3, practiceTime: "2 min to explore",
      nextTitle: "The seven primitive types",
      nextDescription: "Every value has a type. Meet all seven and learn to check them with typeof.",
      exercise: { id: "try-the-values", label: "Try the variables" }, illustration: { line: "const viewerName =", value: '"Ali"', notes: ["A name.", "A string value."] },
    },
    sections: javascriptDeclarationsSections,
    sources: [
      { title: "MDN · let", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let" },
      { title: "MDN · const", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const" },
      { title: "MDN · var", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/var" },
    ],
  },
  {
    slug: "javascript-primitive-types",
    title: "The seven primitive types",
    excerpt: "Every value has a type. Check it with typeof and meet string, number, boolean, undefined, null, bigint, and symbol.",
    topic: "JavaScript",
    category: "Basic",
    date: "Sep 11, 2026",
    readTime: "4 min read",
    accent: "yellow",
    number: "12",
    series: {
      title: "JavaScript, made visible", order: 4, practiceTime: "1 min to explore",
      nextTitle: "Strings",
      nextDescription: "Text in JavaScript: count characters, search inside, join, and change case.",
      exercise: { id: "quick-check", label: "Take the quick check" }, illustration: { line: "typeof 42", value: '"number"', notes: ["One of seven types.", "typeof tells you."] },
    },
    sections: javascriptPrimitivesSections,
    sources: [
      { title: "MDN · typeof", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof" },
      { title: "MDN · Primitive values", url: "https://developer.mozilla.org/en-US/docs/Glossary/Primitive" },
    ],
  },
  {
    slug: "javascript-strings",
    title: "Strings",
    excerpt: "Count characters, find text, join strings, and change case. See why a string never changes in place.",
    topic: "JavaScript",
    category: "Basic",
    date: "Sep 11, 2026",
    readTime: "5 min read",
    accent: "yellow",
    number: "13",
    series: {
      title: "JavaScript, made visible", order: 5, practiceTime: "2 min to explore",
      nextTitle: "Symbol",
      nextDescription: "A value that is always unique, and why that is useful.",
      exercise: { id: "quick-check", label: "Take the quick check" }, illustration: { line: '"Ali".length', value: "3", notes: ["Three letters.", "One number back."] },
    },
    sections: javascriptStringsSections,
    sources: [
      { title: "MDN · String", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String" },
      { title: "MDN · indexOf()", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/indexOf" },
      { title: "MDN · toUpperCase()", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/toUpperCase" },
    ],
  },
  {
    slug: "javascript-symbol",
    title: "Symbol",
    excerpt: "A symbol is a value that is always unique. Learn the optional description, symbol keys, and why symbols exist when strings seem enough.",
    topic: "JavaScript",
    category: "Advanced",
    date: "Sep 11, 2026",
    readTime: "6 min read",
    accent: "yellow",
    number: "14",
    series: {
      title: "JavaScript, made visible", order: 6, practiceTime: "1 min to explore",
      nextTitle: "Operator precedence",
      nextDescription: "Work out which calculation happens first and how parentheses change the answer.",
      exercise: { id: "quick-check", label: "Take the quick check" }, illustration: { line: "const id = Symbol()", value: "Symbol()", notes: ["Always unique.", "Never equal."] },
    },
    sections: javascriptSymbolSections,
    sources: [
      { title: "MDN · Symbol", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol" },
    ],
  },
  {
    slug: "javascript-operator-precedence",
    title: "Operator precedence",
    excerpt: "Learn which calculation happens first, how equal priorities work, and when parentheses change the answer.",
    topic: "JavaScript",
    category: "Basic",
    date: "Sep 12, 2026",
    readTime: "3 min read",
    accent: "yellow",
    number: "23",
    series: {
      title: "JavaScript, made visible", order: 7, practiceTime: "1 min to explore",
      nextTitle: "Equality operators",
      nextDescription: "Compare values with ==, ===, !=, and !==, and see when JavaScript converts types.",
      exercise: { id: "try-it-yourself", label: "Try the calculations" }, illustration: { line: "2 + 3 * 4", value: "14", notes: ["Multiply first.", "Then add."] },
    },
    sections: javascriptOperatorPrecedenceSections,
    sources: [
      { title: "MDN · Operator precedence", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Operator_precedence" },
    ],
  },
  {
    slug: "javascript-equality-operators",
    title: "Equality operators",
    excerpt: "Compare values with ==, ===, !=, and !==. Understand type coercion and why the number 5 differs from the string \"5\".",
    topic: "JavaScript",
    category: "Basic",
    date: "Sep 12, 2026",
    readTime: "5 min read",
    accent: "yellow",
    number: "24",
    series: {
      title: "JavaScript, made visible", order: 8, practiceTime: "1 min to explore",
      nextTitle: "Conditions and the ternary operator",
      nextDescription: "Choose what runs with conditions, AND, OR, NOT, and the ternary operator.",
      exercise: { id: "try-it-yourself", label: "Try the comparisons" }, illustration: { line: '1 === "1"', value: "false", notes: ["Same value.", "Different type."] },
    },
    sections: javascriptEqualityOperatorsSections,
    sources: [
      { title: "MDN · Equality (==)", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Equality" },
      { title: "MDN · Strict equality (===)", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Strict_equality" },
      { title: "ECMAScript · Loose equality rules", url: "https://tc39.es/ecma262/multipage/abstract-operations.html#sec-islooselyequal" },
      { title: "MDN · isNaN()", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/isNaN" },
    ],
  },
  {
    slug: "javascript-conditions-ternary",
    title: "Conditions and the ternary operator",
    excerpt: "Learn if/else, AND, OR, NOT, and the ternary operator with short examples.",
    topic: "JavaScript",
    category: "Basic",
    date: "Sep 12, 2026",
    readTime: "4 min read",
    accent: "yellow",
    number: "26",
    series: {
      title: "JavaScript, made visible", order: 9, practiceTime: "2 min to explore",
      nextTitle: "Objects",
      nextDescription: "Group related values under property names and add behavior with methods.",
      exercise: { id: "try-it-yourself", label: "Try the conditions" }, illustration: { line: 'open ? "Yes" : "No"', value: '"Yes"', notes: ["open is true.", "First branch wins."] },
    },
    sections: javascriptConditionsTernarySections,
    sources: [
      { title: "MDN · if...else", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/if...else" },
      { title: "MDN · Logical AND (&&)", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_AND" },
      { title: "MDN · Logical OR (||)", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_OR" },
      { title: "MDN · Logical NOT (!)", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_NOT" },
      { title: "MDN · Conditional (ternary) operator", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Conditional_operator" },
    ],
  },
  {
    slug: "javascript-objects",
    title: "Objects",
    excerpt: "Group related values under property names. Read and change properties, use methods, and nest values.",
    topic: "JavaScript",
    category: "Basic",
    date: "Sep 13, 2026",
    readTime: "5 min read",
    accent: "yellow",
    number: "27",
    series: {
      title: "JavaScript, made visible", order: 10, practiceTime: "2 min to explore",
      nextTitle: "Arrays",
      nextDescription: "Keep several values together, find items, and change the list.",
      exercise: { id: "quick-check", label: "Take the quick check" }, illustration: { line: "book.title", value: '"Dune"', notes: ["A key.", "Its value."] },
    },
    sections: javascriptObjectsSections,
    sources: [
      { title: "MDN · Working with objects", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects" },
      { title: "MDN · this", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this" },
      { title: "MDN · Object.freeze()", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/freeze" },
    ],
  },
  {
    slug: "javascript-arrays",
    title: "Arrays",
    excerpt: "Keep several values in one list. Find items, change them, and use common array methods.",
    topic: "JavaScript",
    category: "Basic",
    date: "Sep 13, 2026",
    readTime: "5 min read",
    accent: "yellow",
    number: "28",
    series: {
      title: "JavaScript, made visible", order: 11, practiceTime: "2 min to explore",
      nextTitle: "Mutable vs. immutable",
      nextDescription: "Separate changes to a value from variable reassignment, and learn how shared objects behave.",
      exercise: { id: "quick-check", label: "Take the quick check" }, illustration: { line: "const nums =", value: "[1, 2, 3]", notes: ["Three items.", "Index starts at 0."] },
    },
    sections: javascriptArraysSections,
    sources: [
      { title: "MDN · Array", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" },
      { title: "MDN · Indexed collections", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Indexed_collections" },
    ],
  },
  {
    slug: "javascript-immutable-vs-mutable",
    title: "Mutable vs. immutable",
    excerpt: "Separate changes to a value from variable reassignment. Learn why strings stay immutable and const arrays can still change.",
    topic: "JavaScript",
    category: "Basic",
    date: "Sep 13, 2026",
    readTime: "5 min read",
    accent: "yellow",
    number: "29",
    series: {
      title: "JavaScript, made visible", order: 12, practiceTime: "2 min to explore",
      nextTitle: "Functions",
      nextDescription: "Create reusable tasks, supply arguments, and return results to the caller.",
      exercise: { id: "reassignment", label: "Compare the assignments" }, illustration: { line: "const list = [1];", value: ".push(2)", notes: ["Fixed reference.", "Mutable items."] },
    },
    sections: javascriptImmutableMutableSections,
    sources: [
      { title: "MDN · Primitive values and objects", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Data_structures" },
      { title: "MDN · Memory management", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Memory_management" },
      { title: "MDN · String", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String" },
      { title: "MDN · const", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const" },
      { title: "MDN · push()", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/push" },
      { title: "MDN · concat()", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/concat" },
      { title: "MDN · map()", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map" },
    ],
  },
  {
    slug: "javascript-functions",
    title: "Functions",
    excerpt: "Create and call functions, understand parameters and arguments, and see how return values differ from printed output.",
    topic: "JavaScript",
    category: "Functions",
    date: "Sep 13, 2026",
    readTime: "3 min read",
    accent: "yellow",
    number: "30",
    series: {
      title: "JavaScript, made visible", order: 13, practiceTime: "2 min to explore",
      nextTitle: "Arrow functions",
      nextDescription: "Write shorter functions with the fat arrow and learn when a return is still required.",
      exercise: { id: "quick-check", label: "Try a function" }, illustration: { line: "function greet() {", value: "greet()", notes: ["Define once.", "Call many times."] },
    },
    sections: javascriptFunctionsSections,
  },
  {
    slug: "javascript-arrow-functions",
    title: "Arrow functions",
    excerpt: "Write functions with the fat arrow, return a value on one line, and learn when parentheses and return are required.",
    topic: "JavaScript",
    category: "Functions",
    date: "Sep 14, 2026",
    readTime: "3 min read",
    accent: "yellow",
    number: "31",
    series: {
      title: "JavaScript, made visible", order: 14, practiceTime: "2 min to explore",
      nextTitle: "Scope",
      nextDescription: "See where a variable can be used and how a function can change an outer one.",
      exercise: { id: "quick-check", label: "Write three arrow functions" }, illustration: { line: "const double =", value: "n => n * 2", notes: ["Fat arrow.", "Returns n * 2."] },
    },
    sections: javascriptArrowFunctionsSections,
    sources: [
      { title: "MDN · Arrow function expressions", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions" },
    ],
  },
  {
    slug: "javascript-scope",
    title: "Scope",
    excerpt: "Learn where a variable can be used, how function scopes nest inside global scope, and how a function can change an outer variable.",
    topic: "JavaScript",
    category: "Basic",
    date: "Sep 14, 2026",
    readTime: "3 min read",
    accent: "yellow",
    number: "32",
    series: {
      title: "JavaScript, made visible", order: 15, practiceTime: "2 min to explore",
      nextTitle: "Events and handlers",
      nextDescription: "Make the page interactive by listening for clicks and other events.",
      exercise: { id: "quick-check", label: "Change the scope" }, illustration: { line: "{ let secret = 1; }", value: "secret", notes: ["Seen inside.", "Hidden outside."] },
    },
    sections: javascriptScopeSections,
    sources: [
      { title: "MDN · Scope", url: "https://developer.mozilla.org/en-US/docs/Glossary/Scope" },
    ],
  },
  {
    slug: "javascript-events",
    title: "Events and handlers",
    excerpt: "Listen for clicks and other events with addEventListener, write a handler function, and read the event object.",
    topic: "JavaScript",
    category: "Basic",
    date: "Sep 15, 2026",
    readTime: "4 min read",
    accent: "yellow",
    number: "33",
    series: {
      title: "JavaScript, made visible", order: 16, practiceTime: "3 min to explore",
      nextTitle: "Loops",
      nextDescription: "Run the same code many times with for, for...of, and forEach.",
      exercise: { id: "quick-check", label: "Listen for a click" }, illustration: { line: "button.addEventListener(", value: '"click"', notes: ["Wait for it.", "Then run a handler."] },
    },
    sections: javascriptEventsSections,
    sources: [
      { title: "MDN · addEventListener()", url: "https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener" },
      { title: "MDN · Event.target", url: "https://developer.mozilla.org/en-US/docs/Web/API/Event/target" },
    ],
  },
  {
    slug: "javascript-loops",
    title: "Loops",
    excerpt: "Run the same code many times with a for loop or a while loop, walk through strings and arrays with for...of, and use forEach on arrays.",
    topic: "JavaScript",
    category: "Basic",
    date: "Sep 15, 2026",
    readTime: "4 min read",
    accent: "yellow",
    number: "34",
    series: {
      title: "JavaScript, made visible", order: 17, practiceTime: "2 min to explore",
      nextTitle: "Looping over objects",
      nextDescription: "Objects are not iterable. Object.keys, Object.values, and Object.entries turn them into arrays you can loop over.",
      exercise: { id: "quick-check", label: "Count the items" }, illustration: { line: "for (let i = 0; i < 3; i++)", value: "i++", notes: ["Start. Check. Step.", "Runs 3 times."] },
    },
    sections: javascriptLoopsSections,
    sources: [
      { title: "MDN · for", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for" },
      { title: "MDN · while", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/while" },
      { title: "MDN · for...of", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of" },
      { title: "MDN · Array.prototype.forEach()", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach" },
    ],
  },
  {
    slug: "javascript-loop-objects",
    title: "Looping over objects",
    excerpt: "See why for...of fails on an object, then loop over its keys, values, and entries with three built-in methods.",
    topic: "JavaScript",
    category: "Basic",
    date: "Sep 15, 2026",
    readTime: "3 min read",
    accent: "yellow",
    number: "35",
    series: {
      title: "JavaScript, made visible", order: 18, practiceTime: "2 min to explore",
      nextTitle: "for...in",
      nextDescription: "Loop over an object's property keys, including the ones it inherits.",
      exercise: { id: "quick-check", label: "Loop over the keys" }, illustration: { line: "Object.keys(book)", value: '["title"]', notes: ["Keys as an array.", "Now loop it."] },
    },
    sections: javascriptLoopObjectsSections,
    sources: [
      { title: "MDN · Object.keys()", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/keys" },
      { title: "MDN · Object.values()", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/values" },
      { title: "MDN · Object.entries()", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/entries" },
    ],
  },
  {
    slug: "javascript-for-in",
    title: "for...in",
    excerpt: "Loop over an object's property keys, see which properties are inherited, and pick between for...of, forEach, and for...in.",
    topic: "JavaScript",
    category: "Basic",
    date: "Sep 15, 2026",
    readTime: "3 min read",
    accent: "yellow",
    number: "36",
    series: {
      title: "JavaScript, made visible", order: 19, practiceTime: "2 min to explore",
      nextTitle: "map, filter, and reduce",
      nextDescription: "Build new arrays from old ones with map and filter, and combine an array into one value with reduce.",
      exercise: { id: "quick-check", label: "List the keys" }, illustration: { line: "for (const key in book)", value: "key", notes: ["Each key in turn.", "Always a string."] },
    },
    sections: javascriptForInSections,
    sources: [
      { title: "MDN · for...in", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...in" },
      { title: "MDN · Object.create()", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/create" },
    ],
  },
  {
    slug: "javascript-map-filter-reduce",
    title: "map, filter, and reduce",
    excerpt: "Build a new array from every item with map, keep only some items with filter, and combine an array into one value with reduce.",
    topic: "JavaScript",
    category: "Basic",
    date: "Sep 15, 2026",
    readTime: "4 min read",
    accent: "yellow",
    number: "37",
    series: {
      title: "JavaScript, made visible", order: 20, practiceTime: "2 min to explore",
      nextTitle: "Spread and rest",
      nextDescription: "Lay out an array's items one by one with spread, and collect many arguments into one array with rest.",
      exercise: { id: "quick-check", label: "Filter, map, reduce" }, illustration: { line: "[1, 2, 3].map(n => n * 2)", value: "[2, 4, 6]", notes: ["Same length.", "New array."] },
    },
    sections: javascriptMapFilterReduceSections,
    sources: [
      { title: "MDN · Array.prototype.map()", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map" },
      { title: "MDN · Array.prototype.filter()", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter" },
      { title: "MDN · Array.prototype.reduce()", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce" },
      { title: "MDN · Template literals", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals" },
    ],
  },
  {
    slug: "javascript-spread-rest",
    title: "Spread and rest",
    excerpt: "Use three dots to spread an array's items into a new array or a function call, and to collect any number of arguments into one array.",
    topic: "JavaScript",
    category: "Basic",
    date: "Sep 15, 2026",
    readTime: "4 min read",
    accent: "yellow",
    number: "38",
    series: {
      title: "JavaScript, made visible", order: 21, practiceTime: "2 min to explore",
      nextTitle: "Destructuring",
      nextDescription: "Take values from objects and arrays with a short pattern.",
      exercise: { id: "quick-check", label: "Spread the arrays" }, illustration: { line: "[...a, ...b]", value: "...", notes: ["Spread unpacks.", "Rest gathers."] },
    },
    sections: javascriptSpreadRestSections,
    sources: [
      { title: "MDN · Spread syntax (...)", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax" },
      { title: "MDN · Rest parameters", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/rest_parameters" },
    ],
  },
  {
    slug: "javascript-destructuring",
    title: "Destructuring",
    excerpt: "Take values from objects and arrays, skip items you do not need, and collect remaining items with three dots.",
    topic: "JavaScript",
    category: "Basic",
    date: "Sep 18, 2026",
    readTime: "4 min read",
    accent: "yellow",
    number: "39",
    series: {
      title: "JavaScript, made visible", order: 22, practiceTime: "3 min to explore",
      nextTitle: "Asynchronous JavaScript",
      nextDescription: "Learn how promises, fetch, async functions, and await handle work that finishes later.",
      exercise: { id: "quick-check", label: "Destructure a book" }, illustration: { line: "const { name } =", value: "person", notes: ["Pick named values.", "Make variables."] },
    },
    sections: javascriptDestructuringSections,
    sources: [
      { title: "MDN · Destructuring assignment", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment" },
    ],
  },
  {
    slug: "javascript-asynchronous",
    title: "Asynchronous JavaScript",
    excerpt: "Use promises and fetch data, then await a response and its JSON body without stopping all JavaScript.",
    topic: "JavaScript",
    category: "Basic",
    date: "Sep 16, 2026",
    readTime: "4 min read",
    accent: "yellow",
    number: "40",
    series: {
      title: "JavaScript, made visible", order: 23, practiceTime: "3 min to explore",
      nextTitle: "The Event Loop",
      nextDescription: "See how the Call Stack, microtasks, tasks, and browser rendering share one thread.",
      exercise: { id: "quick-check", label: "Wait for a promise" }, illustration: { line: "const value = await", value: "promise", notes: ["Wait in here.", "Other work runs."] },
    },
    sections: javascriptAsynchronousSections,
    sources: [
      { title: "MDN · Introducing asynchronous JavaScript", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Async_JS/Introducing" },
      { title: "MDN · async function", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function" },
      { title: "MDN · await", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/await" },
      { title: "MDN · fetch()", url: "https://developer.mozilla.org/en-US/docs/Web/API/Window/fetch" },
      { title: "MDN · Response.json()", url: "https://developer.mozilla.org/en-US/docs/Web/API/Response/json" },
    ],
  },
  {
    slug: "javascript-event-loop",
    title: "The Event Loop",
    excerpt: "Trace the Call Stack, microtasks, tasks, and rendering to predict exactly why promises run before timers.",
    topic: "JavaScript",
    category: "Advanced",
    date: "Sep 16, 2026",
    readTime: "6 min read",
    accent: "yellow",
    number: "41",
    series: {
      title: "JavaScript, made visible", order: 24, practiceTime: "4 min to explore",
      nextTitle: "Error handling",
      nextDescription: "Handle errors with try, catch, throw, and finally.",
      exercise: { id: "the-event-loop-turn", label: "Trace the event loop" }, illustration: { line: "Promise.then(...) ", value: "before", notes: ["Microtasks drain.", "Then a task runs."] },
    },
    sections: javascriptEventLoopSections,
    sources: [
      { title: "MDN · In depth: Microtasks and the JavaScript runtime environment", url: "https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide/In_depth" },
      { title: "MDN · Using microtasks in JavaScript with queueMicrotask()", url: "https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide" },
      { title: "HTML Standard · Event loops", url: "https://html.spec.whatwg.org/multipage/webappapis.html#event-loops" },
    ],
  },
  {
    slug: "javascript-error-handling",
    title: "Error handling",
    excerpt: "Handle problems with try and catch, create your own errors with throw, and run cleanup code with finally.",
    topic: "JavaScript",
    category: "Basic",
    date: "Sep 18, 2026",
    readTime: "4 min read",
    accent: "yellow",
    number: "42",
    series: {
      title: "JavaScript, made visible", order: 25, practiceTime: "3 min to explore",
      nextTitle: "Modules",
      nextDescription: "Split code into files with exports and imports.",
      exercise: { id: "quick-check", label: "Handle division" }, illustration: { line: "try { ... } catch", value: "error", notes: ["Try code.", "Handle errors."] },
    },
    sections: javascriptErrorHandlingSections,
    sources: [
      { title: "MDN · try...catch", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch" },
      { title: "MDN · throw", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/throw" },
      { title: "MDN · Error", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" },
    ],
  },
  {
    slug: "javascript-modules",
    title: "Modules",
    excerpt: "Split JavaScript into files, then share code with default exports, named exports, and imports.",
    topic: "JavaScript",
    category: "Basic",
    date: "Sep 18, 2026",
    readTime: "5 min read",
    accent: "yellow",
    number: "43",
    series: {
      title: "JavaScript, made visible", order: 26, practiceTime: "4 min to explore",
      nextTitle: "More JavaScript lessons",
      nextDescription: "More lessons are in preparation.",
      exercise: { id: "quick-check", label: "Import multiply" }, illustration: { line: "import { add }", value: "module", notes: ["Share code.", "Import values."] },
    },
    sections: javascriptModulesSections,
    sources: [
      { title: "MDN · JavaScript modules", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules" },
      { title: "MDN · export", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/export" },
      { title: "MDN · import", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/import" },
    ],
  },
  {
    slug: "javascript-principles",
    title: "Principles of JavaScript",
    excerpt: "Follow code line by line as function calls create execution contexts, store local values, and return results to global memory.",
    topic: "JavaScript",
    category: "Principles of JavaScript",
    date: "Oct 6, 2026",
    readTime: "5 min read",
    accent: "yellow",
    number: "44",
    series: {
      title: "JavaScript, made visible", order: 27, practiceTime: "3 min to explore",
      nextTitle: "More JavaScript lessons",
      nextDescription: "More lessons are in preparation.",
      exercise: { id: "trace-the-code", label: "Trace the execution" },
      illustration: { line: "multiplyBy2(3)", value: "6", notes: ["A fresh context.", "A returned value."] },
    },
    sections: javascriptPrinciplesSections,
    sources: [
      { title: "JavaScript: The Hard Parts · Call Stack", url: "https://master.dev/courses/javascript-hard-parts-v3/call-stack/" },
      { title: "MDN · Call stack", url: "https://developer.mozilla.org/en-US/docs/Glossary/Call_stack" },
      { title: "MDN · JavaScript execution model", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model" },
      { title: "MDN · Function declarations and hoisting", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/function" },
      { title: "MDN · return", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/return" },
    ],
  },
  {
    slug: "javascript-generalizing-functions",
    title: "Callback and Higher Order Function",
    excerpt: "Understand callbacks and higher order functions, then follow an array through code, memory, and the call stack.",
    topic: "JavaScript",
    category: "Callbacks and higher order functions",
    date: "Oct 7, 2026",
    readTime: "5 min read",
    accent: "yellow",
    number: "45",
    series: {
      title: "JavaScript, made visible", order: 28, practiceTime: "3 min to explore",
      nextTitle: "More callback lessons",
      nextDescription: "More lessons are in preparation.",
      exercise: { id: "trace-the-code", label: "Trace the array" },
      illustration: { line: "result = [2, 4, 6]", value: "[2, 4, 6]", notes: ["Read each input.", "Build a new array."] },
    },
    sections: javascriptGeneralizingFunctionsSections,
  },
  {
    slug: "javascript-closure",
    title: "Closure",
    excerpt: "See how returned functions keep access to local variables and remember live data between calls.",
    topic: "JavaScript",
    category: "Closure",
    date: "Oct 14, 2026",
    readTime: "10 min read",
    accent: "yellow",
    number: "68",
    series: {
      title: "JavaScript, made visible", order: 29, hideSectionNumbers: true, practiceTime: "3 min to explore",
      nextTitle: "More closure lessons",
      nextDescription: "More lessons are in preparation.",
      exercise: { id: "trace-the-code", label: "Trace the returned function" },
      illustration: { line: "generatedFunc(3)", value: "6", notes: ["Return a function.", "Call its saved code."] },
    },
    sections: javascriptClosureSections,
    sources: [
      { title: "MDN · Closures", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures" },
    ],
  },
  {
    slug: "javascript-type-coercion-metaprogramming",
    title: "Type Coercion & Metaprogramming",
    excerpt: "See why adding 1 to a form value can produce 121, then give an object its own conversion rules.",
    topic: "JavaScript",
    category: "Type Coercion & Metaprogramming",
    date: "Dec 3, 2026",
    readTime: "8 min read",
    accent: "yellow",
    number: "69",
    series: {
      title: "JavaScript, made visible", order: 30, practiceTime: "Flashcards after each topic",
      hideSectionNumbers: true,
      nextTitle: "More type coercion lessons",
      nextDescription: "More lessons are in preparation.",
      exercise: { id: "form-input", label: "Try a form value" },
      illustration: { line: '"12" + 1', value: '"121"', notes: ["Start with text.", "Join the digits."] },
    },
    sections: javascriptTypeCoercionSections,
  },
  {
    slug: "javascript-asynchronous-event-loop",
    title: "Asynchronous JavaScript & the Event Loop",
    excerpt: "Follow a timer and a fetch request through the browser to see when each callback gets to run.",
    topic: "JavaScript",
    category: "Asynchronous JavaScript & the Event Loop",
    date: "Dec 3, 2026",
    readTime: "8 min read",
    accent: "yellow",
    number: "70",
    series: {
      title: "JavaScript, made visible", order: 31, practiceTime: "Flashcards after each topic",
      hideSectionNumbers: true,
      nextTitle: "More asynchronous JavaScript lessons",
      nextDescription: "More lessons are in preparation.",
      exercise: { id: "microtask-queue", label: "Predict the output" },
      illustration: { line: "queueMicrotask(report)", value: "report()", notes: ["Finish the script.", "Run the queued function."] },
    },
    sections: javascriptAsyncEventLoopSections,
  },
  {
    slug: "javascript-classes-prototypes",
    title: "Classes & Prototypes (OOP)",
    excerpt: "Build a game player from an object literal up to a class with shared methods and private state.",
    topic: "JavaScript",
    category: "Classes & Prototypes (OOP)",
    date: "Dec 3, 2026",
    readTime: "10 min read",
    accent: "yellow",
    number: "71",
    series: {
      title: "JavaScript, made visible", order: 32, practiceTime: "Flashcards after each topic",
      hideSectionNumbers: true,
      nextTitle: "More classes and prototypes lessons",
      nextDescription: "More lessons are in preparation.",
      exercise: { id: "object-create", label: "Try a shared method" },
      illustration: { line: "player.award()", value: "score", notes: ["Share the method.", "Keep each player's score."] },
    },
    sections: javascriptClassesPrototypesSections,
  },
  {
    slug: "electron-introduction",
    title: "Introduction to Electron",
    excerpt: "See how Electron joins Chromium and Node.js so web developers can build desktop apps, and meet the three apps this course builds.",
    topic: "Electron",
    category: "Basics",
    date: "Oct 13, 2026",
    readTime: "6 min read",
    accent: "blue",
    number: "65",
    series: {
      title: "Electron, made visible",
      order: 1,
      practiceTime: "5 flashcards · 13 quiz questions",
      nextTitle: "Electron's process model",
      nextDescription: "See why an app has one main process and many renderer processes, and how preload scripts connect them safely.",
      exercise: { id: "lecture-quiz", label: "Take the lecture quiz" },
      illustration: { line: "Chromium + Node.js", value: "Electron", notes: ["Web UI.", "Desktop powers."] },
    },
    sections: electronIntroductionSections,
    sources: [
      { title: "Steve Kinney · Electron, v3 (Frontend Masters)", url: "https://frontendmasters.com/courses/electron-v3/" },
      { title: "Electron · What is Electron?", url: "https://www.electronjs.org/docs/latest/" },
      { title: "Electron · Process model", url: "https://www.electronjs.org/docs/latest/tutorial/process-model" },
      { title: "Electron · contextBridge", url: "https://www.electronjs.org/docs/latest/api/context-bridge" },
      { title: "Electron · Security checklist", url: "https://www.electronjs.org/docs/latest/tutorial/security" },
      { title: "Electron Forge", url: "https://www.electronforge.io/" },
    ],
  },
  {
    slug: "electron-process-model",
    title: "Electron's process model",
    excerpt: "See why an Electron app has one main process and one or more renderer processes, and how preload scripts and IPC let them talk safely.",
    topic: "Electron",
    category: "Basics",
    date: "Oct 13, 2026",
    readTime: "7 min read",
    accent: "blue",
    number: "66",
    series: {
      title: "Electron, made visible",
      order: 2,
      practiceTime: "5 flashcards · 10 quiz questions",
      nextTitle: "The smallest Electron app",
      nextDescription: "Walk through the four files of a hello world Electron app and see what each one does.",
      exercise: { id: "lecture-quiz", label: "Take the lecture quiz" },
      illustration: { line: "main ↔ renderer", value: "IPC", notes: ["One main process.", "Many windows."] },
    },
    sections: electronProcessModelSections,
    sources: [
      { title: "Steve Kinney · Electron, v3 (Frontend Masters)", url: "https://frontendmasters.com/courses/electron-v3/" },
      { title: "Electron · Process model", url: "https://www.electronjs.org/docs/latest/tutorial/process-model" },
      { title: "Electron · Using preload scripts", url: "https://www.electronjs.org/docs/latest/tutorial/tutorial-preload" },
      { title: "Electron · Context isolation", url: "https://www.electronjs.org/docs/latest/tutorial/context-isolation" },
      { title: "Electron · Inter-process communication", url: "https://www.electronjs.org/docs/latest/tutorial/ipc" },
      { title: "Electron · Electron releases", url: "https://www.electronjs.org/docs/latest/tutorial/electron-timelines" },
      { title: "Electron · Updating applications", url: "https://www.electronjs.org/docs/latest/tutorial/updates" },
    ],
  },
  {
    slug: "electron-smallest-app",
    title: "The smallest Electron app",
    excerpt: "Walk through the four files of a hello world Electron app, see what each one does, and learn why real projects start with Electron Forge.",
    topic: "Electron",
    category: "Basics",
    date: "Oct 13, 2026",
    readTime: "9 min read",
    accent: "blue",
    number: "67",
    series: {
      title: "Electron, made visible",
      order: 3,
      practiceTime: "4 flashcards · 11 quiz questions",
      nextTitle: "Your first Electron Forge app",
      nextDescription: "Open the Firesale repo, read the Forge main file, and hide the window until it is ready to show.",
      exercise: { id: "lecture-quiz", label: "Take the lecture quiz" },
      illustration: { line: "new BrowserWindow()", value: "4 files", notes: ["main.js starts.", "The window loads."] },
    },
    sections: electronSmallestAppSections,
    sources: [
      { title: "Steve Kinney · Electron, v3 (Frontend Masters)", url: "https://frontendmasters.com/courses/electron-v3/" },
      { title: "Electron Fiddle", url: "https://www.electronjs.org/fiddle" },
      { title: "Electron · Building your first app", url: "https://www.electronjs.org/docs/latest/tutorial/tutorial-first-app" },
      { title: "Electron · BrowserWindow", url: "https://www.electronjs.org/docs/latest/api/browser-window" },
      { title: "Electron · app", url: "https://www.electronjs.org/docs/latest/api/app" },
      { title: "Electron · Security: Content Security Policy", url: "https://www.electronjs.org/docs/latest/tutorial/security#7-define-a-content-security-policy" },
      { title: "Node.js · process.platform", url: "https://nodejs.org/api/process.html#processplatform" },
      { title: "Electron Forge · Getting started", url: "https://www.electronforge.io/" },
    ],
  },
  {
    slug: "electron-forge-first-app",
    title: "Your first Electron Forge app",
    excerpt: "Open the Firesale repo, see how the Electron Forge main file differs from the vanilla app, and hide the window until it is ready to show.",
    topic: "Electron",
    category: "Basics",
    date: "Oct 31, 2026",
    readTime: "7 min read",
    accent: "blue",
    number: "68",
    series: {
      title: "Electron, made visible",
      order: 4,
      practiceTime: "5 flashcards · 12 quiz questions",
      nextTitle: "More Electron lectures",
      nextDescription: "More lectures are in preparation.",
      exercise: { id: "lecture-quiz", label: "Take the lecture quiz" },
      illustration: { line: "show: false", value: "ready-to-show", notes: ["Load hidden.", "Show when ready."] },
    },
    sections: electronForgeFirstAppSections,
    sources: [
      { title: "Steve Kinney · Electron, v3 (Frontend Masters)", url: "https://frontendmasters.com/courses/electron-v3/" },
      { title: "Electron Forge · Vite plugin", url: "https://www.electronforge.io/config/plugins/vite" },
      { title: "Electron · BrowserWindow: ready-to-show", url: "https://www.electronjs.org/docs/latest/api/browser-window#event-ready-to-show" },
      { title: "Electron · webContents.openDevTools", url: "https://www.electronjs.org/docs/latest/api/web-contents#contentsopendevtoolsoptions" },
      { title: "Node.js · EventEmitter", url: "https://nodejs.org/api/events.html#class-eventemitter" },
      { title: "MDN · Web Workers API", url: "https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API" },
    ],
  },
  {
    slug: "electron-file-dialogs",
    title: "File dialogs and reading files",
    excerpt: "Choose Markdown files with a native dialog, handle cancellation, and read their contents in Electron's main process.",
    topic: "Electron",
    category: "Files",
    date: "Dec 15, 2026",
    readTime: "8 min read",
    accent: "blue",
    number: "72",
    series: {
      title: "Electron, made visible",
      order: 5,
      practiceTime: "5 flashcards · 8 quiz questions",
      nextTitle: "More Electron lectures",
      nextDescription: "More lectures are in preparation.",
      exercise: { id: "lecture-quiz", label: "Take the lecture quiz" },
      illustration: { line: "dialog.showOpenDialog()", value: "readFile", notes: ["Choose a path.", "Read the text."] },
    },
    sections: electronFileDialogsSections,
    sources: [
      { title: "Steve Kinney · Electron, v3 (Frontend Masters)", url: "https://frontendmasters.com/courses/electron-v3/" },
      { title: "Electron · dialog", url: "https://www.electronjs.org/docs/latest/api/dialog" },
      { title: "Node.js · fsPromises.readFile", url: "https://nodejs.org/api/fs.html#fspromisesreadfilepath-options" },
    ],
  },
  {
    slug: "electron-main-to-renderer",
    title: "Sending messages from main to renderer",
    excerpt: "Send file contents to a specific window, receive them in preload, and display the Markdown source and HTML preview.",
    topic: "Electron",
    category: "Processes",
    date: "Dec 17, 2026",
    readTime: "8 min read",
    accent: "blue",
    number: "73",
    series: {
      title: "Electron, made visible",
      order: 6,
      practiceTime: "5 flashcards · 7 quiz questions",
      nextTitle: "More Electron lectures",
      nextDescription: "More lectures are in preparation.",
      exercise: { id: "lecture-quiz", label: "Take the lecture quiz" },
      illustration: { line: "webContents.send()", value: "file-opened", notes: ["Send to a window.", "Receive in preload."] },
    },
    sections: electronMainToRendererSections,
    sources: [
      { title: "Steve Kinney · Electron, v3 (Frontend Masters)", url: "https://frontendmasters.com/courses/electron-v3/" },
      { title: "Electron · Inter-process communication", url: "https://www.electronjs.org/docs/latest/tutorial/ipc" },
      { title: "Electron · ipcRenderer", url: "https://www.electronjs.org/docs/latest/api/ipc-renderer" },
      { title: "Electron · Process sandboxing", url: "https://www.electronjs.org/docs/latest/tutorial/sandbox" },
    ],
  },
  ...pythonArticles,
  ...aiForEveryoneArticles,
];

export const courses = [
  {
    name: "Git",
    href: "/courses/git",
    description: "Learn Git topic by topic with keynotes, examples, flashcards, and short tests.",
    index: "01",
    className: "coral",
  },
  {
    name: "JavaScript",
    href: "/courses/javascript",
    description: "Values, behavior, and browser APIs explained through examples you can try.",
    index: "02",
    className: "yellow",
  },
  {
    name: "AI",
    href: "/articles?topic=AI",
    description: "Models, agents, and tools—understood from first principles.",
    index: "03",
    className: "blue",
  },
  {
    name: "React Native",
    href: "/courses/react-native",
    description: "Build mobile apps through practical lessons on components, navigation, device APIs, and performance.",
    index: "04",
    className: "lime",
  },
  {
    name: "Electron",
    href: "/courses/electron",
    description: "Build desktop apps with web skills: two processes, the file system, and the operating system.",
    index: "05",
    className: "blue",
  },
  {
    name: "Python",
    href: "/courses/python",
    description: "",
    index: "06",
    className: "yellow",
  },
  {
    name: "AI for Everyone",
    href: "/courses/ai-for-everyone",
    description: "Study Andrew Ng’s course on machine learning, AI projects, and their effects on society.",
    index: "07",
    className: "blue",
  },
];

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}
