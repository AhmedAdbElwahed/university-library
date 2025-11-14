"use server";

import { signIn } from "@/auth";
import { prisma } from "@/prisma/prisma";
import { hash, genSalt } from "bcryptjs";
import { headers } from "next/headers";
import { rateLimit } from "@/lib/rateLimiter";
import { redirect } from "next/navigation";
import config from "../config";

export const signInWithCredentials = async ({
  email,
  password,
}: Pick<AuthCredential, "email" | "password">) => {
  const ip = (await headers()).get("x-forwarded-for") || "127.0.0.1";
  const { allowed } = await rateLimit({
    key: `rate_limit:${ip}`,
    limit: 10, // 10 requests
    window: 60, // per 60 seconds
  });

  if (!allowed) return redirect("/too-fast");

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

  const ip = (await headers()).get("x-forwarded-for") || "127.0.0.1";
  const { allowed } = await rateLimit({
    key: `rate_limit:${ip}`,
    limit: 10, // 10 requests
    window: 60, // per 60 seconds
  });

  if (!allowed) return redirect("/too-fast");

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

    const data = await fetch(config.env.workflow.n8nUserOnboarding!, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        name: fullName,
      }),
    });

    console.log(await data.json());

    await signInWithCredentials({ email, password });
    return { success: true };
  } catch (error) {
    console.error("Sign Up Failed", error);
    return { success: false, error: "Sign Up Failed" };
  }
};
