import { NextRequest } from "next/server";
import prisma from "@/lib/prisma";
//any request that come from api/user hit this backend
export function GET() {
  return Response.json({
    username: "wkjef",
    password: 32213312,
  });
}

export async function POST(req: NextRequest) {
  try {
    console.log("post request hit");
    const body = await req.json();
    const res = await prisma.user.create({
      data: {
        username: body.username,
        password: body.password,
      },
    });

    return Response.json({
      resid: res.id,
      msg: "you are logged in ",
    });
  } catch (e) {
    return Response.json({
      msg: "error while signup",
    });
  }
}
