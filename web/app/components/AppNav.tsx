"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/create", label: "Create" },
  { href: "/gallery", label: "Gallery" },
] as const;

export default function AppNav() {
  const pathname = usePathname();

  return (
    <nav className="border-b border-[#444] bg-[#2d2d2d] px-6 py-3">
      <div className="mx-auto flex max-w-[900px] items-center gap-1">
        <Link
          href="/"
          className="mr-4 text-lg font-semibold text-[#eee] no-underline"
        >
          Meme Generator
        </Link>
        {navItems.map(({ href, label }) => {
          const isActive =
            pathname === href || (href === "/create" && pathname === "/");
          return (
            <Link
              key={href}
              href={href}
              className={`rounded-md px-3 py-2 text-sm font-medium no-underline transition-colors ${
                isActive
                  ? "bg-[#4a9eff] text-white"
                  : "text-[#9fb5d1] hover:bg-[#3d3d3d] hover:text-[#eee]"
              }`}
            >
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
