import Link from "next/link";

const NavLink = ({ href, title, active = false, onClick }) => {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={active ? "true" : undefined}
      className={`group relative block px-1 py-2 text-base transition-colors duration-300 ${
        active
          ? "text-[var(--ice-white)]"
          : "text-[var(--secondary-gray)] hover:text-[var(--ice-white)]"
      }`}
    >
      {title}
      <span
        className={`absolute -bottom-0.5 left-0 h-0.5 rounded-full bg-gradient-to-r from-[var(--main-red)] to-[var(--hover-red)] transition-all duration-300 ${
          active ? "w-full" : "w-0 group-hover:w-full"
        }`}
      />
    </Link>
  );
};

export default NavLink;
