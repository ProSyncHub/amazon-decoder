import { cookies } from "next/headers";

import { verifyToken } from "@/lib/session";

export async function GET() {
  try {
    const token = (
      await cookies()
    ).get("token")?.value;

    if (!token) {
      return Response.json(
        {
          success: false,
        },
        {
          status: 401,
        }
      );
    }

    const payload =
      await verifyToken(token);

    return Response.json({
      success: true,
      email: payload?.email,
    });
  } catch (error) {
    console.log(error);

    return Response.json(
      {
        success: false,
      },
      {
        status: 500,
      }
    );
  }
}