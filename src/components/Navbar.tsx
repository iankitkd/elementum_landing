const APP_NAME = "Elementum";
const navItems = ["Home", "Studio", "Services", "Contact", "FAQs"];

export default function Navbar() {
  return (
    <nav className="flex justify-around items-center px-8 py-6">
      <a href="/">
        <h1 className="font-gerbil text-xl font-semibold">{APP_NAME}</h1>
      </a>
      <ul className="hidden md:flex gap-8 font-semibold leading-6">
        {navItems.map((item) => (
          <li key={item}>
            <a href={`#${item.toLocaleLowerCase()}`}>{item}</a>
          </li>
        ))}
      </ul>
      <div className="w-6 h-0.5 cursor-pointer bg-black relative before:content-[''] before:absolute before:w-6 before:h-0.5 before:bg-black before:-top-2" />{" "}
    </nav>
  );
}
