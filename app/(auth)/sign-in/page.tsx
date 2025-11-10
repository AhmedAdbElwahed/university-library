"use client";

import AuthForm from "@/components/AuthForm";
import { signInSchema } from "@/lib/validations";
import React from "react";
import { signInWithCredentials } from "@/lib/actions/auth";

const page = () => {
  return (
    <AuthForm
      type="SIGN_IN"
      onSubmit={signInWithCredentials}
      schema={signInSchema}
      defaultValues={{
        email: "",
        password: "",
      }}
    />
  );
};

export default page;
