import { NextResponse } from "next/server";
import { prisma } from "@lib/prisma";
import { hash } from "@lib/hash";

export async function POST(req) {
  try {
    const { username, email, password } = await req.json();

    // 1️⃣ validation
    if (!username || !email || !password)
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });

    // 2️⃣ uniqueness check
    const exists = await prisma.user.findFirst({
      where: { OR: [{ username }, { email }] },
    });
    if (exists)
      return NextResponse.json({ error: "User already exists" }, { status: 409 });

    // 3️⃣ create user + default settings in **one transaction**
    await prisma.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: { username, email, password: await hash(password) },
      });

      // empty settings row – customise defaults if you need
      await tx.userSettings.create({
        data: {
          userId: user.id,
          apiUrl: "",
          assistantId: "",
          phoneNumberId: "",
          authToken: "",
        },
      });
    });

    return NextResponse.json({ message: "Registered!" }, { status: 201 });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
