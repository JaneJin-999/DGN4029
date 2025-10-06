"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Nav() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const linkClass = (href) =>
    `relative inline-block px-0.5
     after:content-[''] after:absolute after:left-0 after:-bottom-1
     after:h-[1px] after:bg-white after:w-0
     after:transition-all after:duration-200
     hover:after:w-full
     ${pathname === href ? "after:w-full" : ""}`;

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/50 backdrop-blur text-white">
      <div className="flex items-center justify-end px-4 py-3">
        <ul className="hidden sm:flex items-center space-x-4">
          <li>
            <Link href="/" className={linkClass("/")}>
              Home
            </Link>
          </li>
          <li className="border-l border-white pl-4">
            <Link href="/about" className={linkClass("/about")}>
              About
            </Link>
          </li>
          <li className="border-l border-white pl-4">
            <Link href="/works" className={linkClass("/works")}>
              Works
            </Link>
          </li>
        </ul>

        <button
          className="sm:hidden font-semibold"
          aria-controls="mobile-menu"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((v) => !v)}
        >
          Menu
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`sm:hidden absolute top-full left-0 right-0 z-40 bg-black/90 backdrop-blur px-4 py-6
        transform transition-all duration-300 ease-in-out
        ${isOpen ? "max-h-60 opacity-100" : "max-h-0 opacity-0 overflow-hidden"}
        `}
      >
        <ul className="flex flex-col divide-y divide-white">
          <li className="py-2">
            <Link
              href="/"
              className={linkClass("/")}
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
          </li>
          <li className="py-2">
            <Link
              href="/about"
              className={linkClass("/about")}
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>
          </li>
          <li className="py-2">
            <Link
              href="/works"
              className={linkClass("/works")}
              onClick={() => setIsOpen(false)}
            >
              Works
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
