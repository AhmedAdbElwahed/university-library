"use client";

import { cn, getInitialLetters } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Session } from "next-auth";

const Header = ({ session }: { session: Session }) => {
  const pathname = usePathname();

  return (
    <header className="my-10 flex justify-between gap-5">
      <Link className="flex justify-between gap-2 items-center" href="/">
        <Image
          src={"/icons/logo.svg"}
          alt="University Library Logo"
          width={40}
          height={40}
        />
        <span className="font-bold text-white text-2xl">BookWise</span>
      </Link>
      <ul className="flex flex-row items-center gap-8">
        <li>
          <Link
            href="/library"
            className={cn(
              "text-base cursor-pointer capitalize",
              pathname === "/library" ? "text-light-200" : "text-light-100",
            )}
          >
            Library
          </Link>
        </li>
        <li>
          <Link href="/profile">
            <Avatar className="bg-blue-500">
              <AvatarFallback
                className="text-white"
                style={{
                  backgroundColor: "oklch(62.3% 0.214 259.815)",
                }}
              >
                {getInitialLetters(session?.user?.name || "NO")}
              </AvatarFallback>
            </Avatar>
          </Link>
        </li>
      </ul>
    </header>
  );
};

export default Header;
