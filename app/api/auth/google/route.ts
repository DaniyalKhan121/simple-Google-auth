import { NextResponse } from "next/server";

type GoogleUserInfo = {
  sub: string;
  name?: string;
  email?: string;
  picture?: string;
};

export async function POST(request: Request) {
  try {
    const { accessToken } = (await request.json()) as { accessToken?: string };

    if (!accessToken) {
      return NextResponse.json({ error: "Missing access token." }, { status: 400 });
    }

    const profileResponse = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      cache: "no-store",
    });

    if (!profileResponse.ok) {
      return NextResponse.json({ error: "Google profile request failed." }, { status: 401 });
    }

    const profile = (await profileResponse.json()) as GoogleUserInfo;

    if (!profile.sub || !profile.email) {
      return NextResponse.json({ error: "Invalid Google profile." }, { status: 401 });
    }

    const response = NextResponse.json({
      user: {
        id: profile.sub,
        name: profile.name ?? "Google user",
        email: profile.email,
        picture: profile.picture ?? "",
      },
    });

    response.cookies.set(
      "auth_user",
      JSON.stringify({
        id: profile.sub,
        name: profile.name ?? "Google user",
        email: profile.email,
        picture: profile.picture ?? "",
      }),
      {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
      },
    );

    return response;
  } catch {
    return NextResponse.json({ error: "Unable to sign in with Google." }, { status: 500 });
  }
}