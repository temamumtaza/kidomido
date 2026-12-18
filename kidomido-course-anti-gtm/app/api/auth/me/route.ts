import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/server/auth";
import { isDatabaseConfigured } from "@/lib/server/db";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!isDatabaseConfigured()) {
    return NextResponse.json({
      authenticated: false,
      dbConfigured: false,
      user: null,
    });
  }

  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({
      authenticated: false,
      dbConfigured: true,
      user: null,
    });
  }

  return NextResponse.json({
    authenticated: true,
    dbConfigured: true,
    user: {
      email: user.email,
      name: user.name,
      mustSetPassword: user.mustSetPassword,
      emailVerified: user.emailVerified,
      ownedCourses: user.ownedCourses,
      extraToolsCourses: user.extraToolsCourses,
    },
  });
}
