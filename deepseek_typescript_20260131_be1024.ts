// middleware.ts
import { withAuth } from 'next-auth/middleware';
import { NextResponse } from 'next/server';

export default withAuth(
  function middleware(req) {
    // Admin route protection
    if (req.nextUrl.pathname.startsWith('/admin')) {
      const token = req.nextauth.token;
      
      if (!token) {
        return NextResponse.redirect(new URL('/admin/login', req.url));
      }
      
      if (req.nextUrl.pathname.startsWith('/admin/settings')) {
        if (token.role !== 'ADMIN') {
          return NextResponse.redirect(new URL('/admin/dashboard', req.url));
        }
      }
    }
    
    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
  }
);

export const config = {
  matcher: [
    '/admin/:path*',
    '/api/admin/:path*',
  ],
};