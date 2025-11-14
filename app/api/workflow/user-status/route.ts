import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/prisma/prisma";

const ONE_DAY = 24 * 60 * 60 * 1000;
const THREE_DAYS = 3 * ONE_DAY;
const THIRTY_DAYS = 30 * ONE_DAY;

export const GET = async (req: NextRequest) => {
  const { searchParams } = new URL(req.url);
  const email = searchParams.get("email");

  let isUserActive = true;

  if (!email) {
    return NextResponse.json(
      {
        success: false,
        message: "Provide and email",
      },
      { status: 402 },
    );
  }

  const user = await prisma.user.findUnique({
    where: {
      email: email,
    },
  });

  if (!user)
    return NextResponse.json(
      {
        success: false,
        message: "User not found",
      },
      { status: 404 },
    );
  const lastActiveDate = new Date(user.lastActivityDate);
  const now = new Date();
  const timeDifference = now.getTime() - lastActiveDate.getTime();
  if (timeDifference > THREE_DAYS && timeDifference <= THIRTY_DAYS) {
    isUserActive = false;
  }
  return NextResponse.json({
    email,
    isUserActive,
    isEmailServiceSub: user.isEmailServiceSub,
  });
};
