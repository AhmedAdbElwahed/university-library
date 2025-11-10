import React from "react";
import { signOut } from "@/auth";
import { Button } from "@/components/ui/button";
import BookList from "@/components/BookList";
import { sampleBooks } from "@/constants";

const Page = () => {
  return (
    <>
      <div className="mb-10">
        <form
          action={async () => {
            "use server";
            await signOut();
          }}
        >
          <Button className="">Logout</Button>
        </form>
      </div>

      <BookList title={"Borrowed Books"} books={sampleBooks} />
    </>
  );
};
export default Page;
