"use client";

import AuthForm from "@/components/AuthForm";
import { signUpSchema } from "@/lib/validations";
import React from "react";
import { signUp } from "@/lib/actions/auth";

const page = () => {
  return (
    <AuthForm
      type="SIGN_UP"
      onSubmit={signUp}
      schema={signUpSchema}
      defaultValues={{
        email: "",
        password: "",
        fullName: "",
        universityId: 0,
        universityCard: "",
        isEmailServiceSub: false,
      }}
    />
  );
};

export default page;
