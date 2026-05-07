import { cookies } from "next/headers";

import { createToken } from "@/lib/session";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const allowedEmails =
      process.env.AUTH_EMAILS?.split(
        ","
      ) || [];

    if (
      !allowedEmails.includes(
        body.email
      )
    ) {
      return Response.json(
        {
          success: false,
        },
        {
          status: 401,
        }
      );
    }

    if (
      body.password !==
      process.env.AUTH_PASSWORD
    ) {
      return Response.json(
        {
          success: false,
        },
        {
          status: 401,
        }
      );
    }

    const token =
      await createToken(body.email);

    (await cookies()).set(
      "token",
      token,
      {
        httpOnly: true,
        secure: false,
        path: "/",
      }
    );

    return Response.json({
      success: true,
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