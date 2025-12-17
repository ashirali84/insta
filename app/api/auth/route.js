import { NextResponse } from "next/server";
import connectDB from "@/app/utils/database";
import { register } from "@/app/controlers/authControler";

export async function POST(req) {
  try {
    await connectDB();

    return register(req); // always register

  } catch (error) {
    return NextResponse.json(
      { message: "Server error", error: error.message },
      { status: 500 }
    );
  }
}
