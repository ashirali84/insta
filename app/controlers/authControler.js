import { NextResponse } from "next/server";
import Users from "../models/Users";


// ONLY REGISTER (no login)
export const register = async (req) => {
  try {
    const { username, password } = await req.json();

    if (!username || !password) {
      return NextResponse.json({
        message: "All fields are required",
        success: false,
      });
    }

    

    const user = await Users.create({
      username,
      password: password,
    });

    return NextResponse.json({
      message: "Registration successful",
      user,
      success: true,
    });

  } catch (error) {
    return NextResponse.json({
      message: "Server error",
      error: error.message,
      success: false,
    });
  }
};
