type SplitTextProps = {
  text: string;
  className?: string;
  delay?: number;
};

export default function SplitText({
  text,
  className = "",
  delay = 0,
}: SplitTextProps) {
  const words = text.split(" ");

  return (
    <span className={className}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="inline-block overflow-hidden align-bottom"
        >
          <span
            className="animate-word-reveal inline-block"
            style={{ animationDelay: `${delay + index * 0.07}s` }}
          >
            {word}
            {index < words.length - 1 ? "\u00A0" : ""}
          </span>
        </span>
      ))}
    </span>
  );
}
