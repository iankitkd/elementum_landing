import Scribble from "/public/assets/scribble.svg";

export default function ScribbleText({ text }: { text: string }) {
  return (
    <span className="relative">
      {text}
      <img
        src={Scribble}
        alt="Scribble"
        className="absolute bottom-0 translate-y-1/2 inset-x-0"
      />
    </span>
  );
}
