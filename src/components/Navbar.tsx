const APP_NAME = "Elementum";
const navItems = ["Home", "Studio", "Services", "Contact", "FAQs"];

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-5 sm:px-8 lg:px-12 xl:px-16 py-5 sm:py-6 gap-4">
      <a href="/" className="shrink-0">
        <h1 className="font-gerbil text-lg sm:text-xl font-semibold">
          {APP_NAME}
        </h1>
      </a>
      <ul className="hidden lg:flex gap-6 xl:gap-8 font-semibold leading-6">
        {navItems.map((item) => (
          <li key={item} className="hover:underline">
            <a href={`#${item.toLocaleLowerCase()}`}>{item}</a>
          </li>
        ))}
      </ul>
      <div className="w-6 h-0.5 shrink-0 cursor-pointer bg-black relative before:content-[''] before:absolute before:w-6 before:h-0.5 before:bg-black before:-top-2" />
    </nav>
  );
}
