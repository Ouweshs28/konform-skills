import { NextResponse, type NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  if (request.headers.get('x-forwarded-proto') === 'http') {
    return NextResponse.redirect(new URL(request.url.replace('http:', 'https:')), 308);
  }
  return NextResponse.next();
}
