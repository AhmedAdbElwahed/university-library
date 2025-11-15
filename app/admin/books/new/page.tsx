import React from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const Page = () => {
  return (
    <>
      <Button asChild className="back-btn bg-primary-admin text-white">
        <Link href={"/admin/books"}>
          <ArrowLeft /> Go Back
        </Link>
      </Button>
      <section className="w-full max-w-2xl">
        <p>Book Form</p>
      </section>
    </>
  );
};
export default Page;
