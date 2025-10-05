import { cookies } from 'next/headers'
import { NextRequest, NextResponse } from "next/server";

export async function middleware(req: NextRequest) {
    console.log("!!! the url is " + req.nextUrl);
    const path = req.nextUrl.pathname;
    if (path === '/') {
        const c = await cookies();
        let variant = c.get('variant')?.value;
        if (!variant) {
            variant = Math.random() < 0.5 ? 'v1' : 'v2';
            c.set('variant', variant, { path: '/' });
        }
        return NextResponse.rewrite(new URL(`/${variant}`, req.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/']
}