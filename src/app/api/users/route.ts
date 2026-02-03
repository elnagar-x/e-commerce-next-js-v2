// app/api/users/route.ts
import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

// Path to a users.json file (create an empty array [] in this file first)
const filePath = path.join(process.cwd(), "users.json");

export async function POST(req: Request) {
  try {
    const userData = await req.json();

    // 1. Read existing users
    const fileData = fs.readFileSync(filePath, "utf8");
    const users = JSON.parse(fileData);

    // 2. Add new user with an ID
    const newUser = { ...userData, id: Date.now() };
    users.push(newUser);

    // 3. Save back to users.json
    fs.writeFileSync(filePath, JSON.stringify(users, null, 2));

    return NextResponse.json(newUser, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to save user" },
      { status: 500 },
    );
  }
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const email = searchParams.get("email");
  const password = searchParams.get("password");

  const fileData = fs.readFileSync(filePath, "utf8");
  const users = JSON.parse(fileData);

  const user = users.find(
    (u: any) => u.email === email && u.password === password,
  );

  if (!user) {
    return NextResponse.json(
      { message: "Invalid credentials" },
      { status: 401 },
    );
  }

  return NextResponse.json(user);
}
