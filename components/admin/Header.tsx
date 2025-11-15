import React from "react";
import { Session } from "next-auth";

const Header = ({ session }: { session: Session }) => {
  return (
    <header className="admin-header">
      <div>
        <h2 className="text-dark-400 font-semibold text-2xl">
          Welcome, {session?.user?.name}
        </h2>
        <p className="text-slate-500 text-base">Monitor All Users And Books</p>
      </div>
      {/*  TODO: Add search functionality later on. */}
      <p>Search</p>
    </header>
  );
};
export default Header;
