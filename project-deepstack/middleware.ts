import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Simplified Middleware for Testing
export async function middleware(request: NextRequest) {
  // Allow all routes for testing
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};
