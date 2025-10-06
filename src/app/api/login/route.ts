import { NextRequest, NextResponse } from "next/server";
import { SignJWT } from "jose";
import { SECRET } from "@/const";

export async function POST(request: NextRequest) {
    const { username } = await request.json();

    if (username === 'admin') {
        const resp = new NextResponse();
        const token = await new SignJWT({ username, role: 'admin' })
            .setProtectedHeader({ alg: "HS256" })
            .setExpirationTime("10s")
            .sign(SECRET);

        resp.cookies.set('token', token, { httpOnly: true, path: '/' });
        return resp;
    } else {
        return NextResponse.json({ error: 'Invalid username' }, { status: 401 });
    }
}