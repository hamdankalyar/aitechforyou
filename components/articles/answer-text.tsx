// Keep existing plain answers while allowing short, bold-led bullet explanations.
export function AnswerText({ text }: { text: string }) {
  const lines = text.split("\n");
  if (!lines.every(line => line.startsWith("- **"))) return <>{text}</>;

  return <span className="answer-points" role="list">
    {lines.map((line, index) => <span role="listitem" key={index}>
      <span aria-hidden="true">• </span>
      {line.slice(2).split(/(\*\*\S(?:.*?\S)?\*\*)/g).map((part, partIndex) => partIndex % 2 ? <strong key={partIndex}>{part.slice(2, -2)}</strong> : part)}
    </span>)}
  </span>;
}
