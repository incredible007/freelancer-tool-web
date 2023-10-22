import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import * as jose from 'jose';

export async function middleware(request: NextRequest) {
    if (request.url.includes('auth') || request.url.includes('fetch-model-by-uuid')) {
        return NextResponse.next()
    }

    try {
        const secret = new TextEncoder().encode(
            'SECRET',
        )
        const authHeader = request.headers.get('Authorization')
        const jwt = authHeader?.split(' ').at(1) ?? ''

        const res = await jose.jwtVerify(jwt, secret, {
            issuer: 'urn:example:issuer',
            audience: 'urn:example:audience',
            algorithms: ['HS256']
        })
        return NextResponse.next()
    } catch {
        return NextResponse.json(
            { success: false, message: 'authentication failed' },
            { status: 401 }
        )
    }
}

export const config = {
    matcher: [
        '/api/(.*)',
    ],
}