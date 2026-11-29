type NavigationLinkType = {
  href: string;
  text: string;
  active?: boolean;
  large?: boolean;
  handleClick?: () => void;
};

export default function NavigationLink({ href, text, active = false, large = false, handleClick }: NavigationLinkType) {
  return (
    <li className="list-none">
      <a
        href={href}
        onClick={handleClick}
        aria-current={active ? "location" : undefined}
        className={`font-semibold text-accent relative group inline-block py-1 ${
          large ? "text-2xl" : "text-sm"
        }`}
      >
        {text}
        <span
          className={`absolute -bottom-0.5 left-0 h-0.5 bg-accent rounded-full transition-all duration-300 ${
            active ? "w-full" : "w-0 group-hover:w-full"
          }`}
        />
      </a>
    </li>
  );
}
