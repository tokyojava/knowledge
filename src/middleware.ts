import { cookies } from 'next/headers'
import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";
import { SECRET } from './const';

export async function middleware(req: NextRequest) {
    console.log("!!! the url is " + req.url);
    const path = req.nextUrl.pathname;
    if (path === '/') {
        const c = await cookies();
        let variant = c.get('variant')?.value;
        if (!variant) {
            variant = Math.random() < 0.5 ? 'v1' : 'v2';
            c.set('variant', variant, { path: '/' });
        }
        return NextResponse.rewrite(new URL(`/${variant}`, req.url));
    } else if (path.startsWith('/notes')) {
        const c = await cookies();
        const token = c.get('token')?.value;
        if (!token) {
            const url = new URL('/login', req.url);
            url.searchParams.set('from', path);
            return NextResponse.redirect(url);
        } else {
            try {
                await jwtVerify(token, SECRET);
            } catch (err) {
                const url = new URL('/login', req.url);
                url.searchParams.set('from', path);
                return NextResponse.redirect(url);
            }

        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/', '/notes/:path*'],
}