"use client";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

type NavbarProps = {
  title: string;
  homeText?: string;
  about?: string;
  loginText?: string;
};

export default function Navbar({
  title,
  homeText = "Home",
  about = "About",
  loginText = "Login",
}: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const menuItems = [
    { name: homeText, href: "/" },
    { name: about, href: "/about" },
  ];
  return (
    <div className={"pt-5 px-10 pb-10 sm:px-25 "}>
      <nav className="flex-col sm:flex-row  rounded-full flex items-center bg-indigo-950 px-6 py-4 text-white justify-between">
        <span className="font-bold">{title}</span>
        <button
          type="button"
          className="rounded-lg px-3 py-2 sm:hidden"
          aria-expanded={isMenuOpen}
          aria-controls="navbar-links"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? "Close" : "Menu"}
        </button>
        <div
          id="navbar-links"
          className={`${isMenuOpen ? "flex" : "hidden"} flex-col items-center gap-4 sm:flex sm:flex-row`}
        >
          {menuItems.map((items) => (
            <Link
              key={items.name}
              href={items.href}
              onClick={() => setIsMenuOpen(false)}
              aria-current={pathname === items.href ? "page" : undefined}
              className={
            `${pathname === items.href ? "text-green-300" : "hover:text-indigo-300"}  motion-safe:hover:scale-105 motion-safe:transition motion-safe:duration-200`
              }
            >
              {items.name}
            </Link>
          ))}

          <button
            type="button"
            disabled
            className="bg-indigo-100 text-indigo-600 font-bold rounded-lg py-2 px-4 hover:bg-indigo-200 hover:text-indigo-900 motion-safe:hover:scale-105 motion-safe:transition motion-safe:duration-200"
          >
            {loginText}
          </button>
        </div>
      </nav>
    </div>
  );
}
