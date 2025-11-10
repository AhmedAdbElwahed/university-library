"use server";

import { signIn } from "@/auth";
import { prisma } from "@/prisma/prisma";
import { hash, genSalt } from "bcryptjs";

export const signInWithCredentials = async ({
  email,
  password,
}: Pick<AuthCredential, "email" | "password">) => {
  try {
    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });
    if (result?.error) {
      return { success: false, error: result.error };
    }
    return { success: true };
  } catch (error) {
    console.error("SignIn Error: ", error);
    return { success: false, error: "SignIn Error" };
  }
};

export const signUp = async (params: AuthCredential) => {
  const { fullName, email, password, universityId, universityCard } = params;
  const exitingUser = await prisma.user.findUnique({
    where: { email },
  });

  if (exitingUser) return { success: false, error: "User already exists" };

  const salt = await genSalt(10);
  const hashPassword = await hash(password, salt);

  try {
    await prisma.user.create({
      data: {
        fullName: fullName,
        email: email,
        password: hashPassword,
        universityId: universityId,
        universityCard: universityCard,
      },
    });

    await signInWithCredentials({ email, password });
    return { success: true };
  } catch (error) {
    console.error("Sign Up Failed", error);
    return { success: false, error: "Sign Up Failed" };
  }
};
