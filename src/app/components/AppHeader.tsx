"use client";

import Link from "next/link";

type AppHeaderProps = {
  title: string;
  backHref?: string;
};

export default function AppHeader({
  title,
  backHref = "/",
}: AppHeaderProps) {
  return (
    <header className="mb-6 flex items-center justify-between">
      <Link
        href={backHref}
        className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-black/5"
      >
        ←
      </Link>

      <h1 className="text-2xl font-bold">{title}</h1>

      <div className="w-10" />
    </header>
  );
}