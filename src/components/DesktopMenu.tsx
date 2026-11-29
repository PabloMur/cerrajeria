import AttentionStatus from "./ui/AttentionStatus";
import NavigationLink from "./ui/NavigationLink";
import { NAV_LINKS } from "@/hooks";

export default function DesktopMenu({ active }: { active?: string }) {
  return (
    <div className="hidden sm:flex justify-center items-center">
      <ul className="flex gap-5 h-full justify-center items-center">
        {NAV_LINKS.map((link) => (
          <NavigationLink
            key={link.href}
            href={link.href}
            text={link.text}
            active={active === link.href.slice(1)}
          />
        ))}
        <li className="list-none hidden lg:block">
          <AttentionStatus />
        </li>
      </ul>
    </div>
  );
}
