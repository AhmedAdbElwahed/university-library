import React, { ReactNode } from "react";
import "../globals.css";
import Header from "@/components/Header";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { after } from "next/server";
import { prisma } from "@/prisma/prisma";

const Layout = async ({ children }: { children: ReactNode }) => {
  const session = await auth();
  if (!session) redirect("/sign-in");

  after(async () => {
    if (!session?.user?.id) return;

    // get user and see if the last activity date is today
    const user = await prisma.user.findUnique({
      where: { id: session?.user?.id },
    });

    if (user?.lastActivityDate === new Date()) return;

    await prisma.user.update({
      where: {
        id: session?.user?.id,
      },
      data: {
        lastActivityDate: new Date(),
      },
    });
  });
  return (
    <main className="root-container">
      <div className="mx-auto max-w-7xl">
        <Header session={session} />
        <div className="mt-20 pb-20 ">{children}</div>
      </div>
    </main>
  );
};

export default Layout;
