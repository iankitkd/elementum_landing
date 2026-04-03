import { cn } from "../utils/utils";

export default function HighlightedText({
  text,
  bgColor = "#D7EEDD",
  className,
}: {
  text: string;
  bgColor?: string;
  className?: string;
}) {
  return (
    <span className="relative inline-block">
      {text}
      <span
        className={cn(
          `absolute -inset-x-3 inset-y-0 -z-10 rounded-full`,
          className,
        )}
        style={{ backgroundColor: bgColor }}
      />
    </span>
  );
}
