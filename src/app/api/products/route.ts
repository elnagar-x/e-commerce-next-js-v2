import { NextResponse } from "next/server";
import path from "path";
import { promises as fs } from "fs";

export async function GET() {
  try {
    const jsonDirectory = path.join(process.cwd(), "data");
    const fileContents = await fs.readFile(jsonDirectory + "/db.json", "utf8");
    const data = JSON.parse(fileContents);
    return NextResponse.json(data.products);
  } catch (error) {
    console.error("ROUTE ERROR:", error); // Check your VS Code Terminal for this!
    return NextResponse.json({ error: "Failed to read data" }, { status: 500 });
  }
}
