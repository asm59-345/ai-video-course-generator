import { currentUser } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/config/db";
import { usersTable } from "@/config/schema";
import { eq } from "drizzle-orm";

export async function POST(req: NextRequest) {
  try {
    const user = await currentUser();

    if (!user?.primaryEmailAddress?.emailAddress) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const email = user.primaryEmailAddress.emailAddress;

    // if user already exists, return
    const users = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.email, email));

    // if not create a new user in DB
    if (users.length === 0) {
      const [newUser] = await db
        .insert(usersTable)
        .values({
          email,
          name: user.firstName ?? "",
        })
        .returning();

      return NextResponse.json(newUser);
    }

    return NextResponse.json(users[0]);
  } catch (error) {
    console.error("/api/route POST error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
