import React from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { BookPlusIcon } from "lucide-react";

const Page = () => {
  return (
    <section className="w-full rounded-2xl bg-white p-7">
      <div className={"flex flex-wrap items-center justify-between gap-2"}>
        <h2>All Books</h2>
        <Button className="bg-primary-admin text-white" asChild={true}>
          <Link href={"/admin/books/new"}>
            <BookPlusIcon /> Create Book
          </Link>
        </Button>
      </div>
      <div className="mt-7 w-full overflow-hidden">Table</div>
    </section>
  );
};
export default Page;
