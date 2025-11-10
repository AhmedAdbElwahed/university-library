import React from "react";

const Page = () => {
  return (
    <main className="root-container flex min-h-screen flex-col items-center justify-center">
      <h1 className="font-bebas-neue text-5xl font-bold text-light-100">
        Rate Limit Exceeded
      </h1>
      <p className="text-center mt-3 max-w-xl text-light-100">
        Please wait a few moments then try again
      </p>
    </main>
  );
};
export default Page;
