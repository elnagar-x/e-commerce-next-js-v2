import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "users.json");

export async function POST(req: Request) {
  try {
    const userData = await req.json();

    const fileData = fs.readFileSync(filePath, "utf8");
    const users = JSON.parse(fileData);

    const newUser = { ...userData, id: Date.now() };
    users.push(newUser);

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
