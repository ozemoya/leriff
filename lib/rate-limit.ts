import { NextRequest, NextResponse } from 'next/server';

const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

export function rateLimit(request: NextRequest, limit: number = 10, windowMs: number = 60000) {
  const ip = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown';
  const now = Date.now();

  const record = rateLimitMap.get(ip);
  
  if (record && now < record.resetTime) {
    if (record.count >= limit) {
      return {
        limited: true,
        response: NextResponse.json({ error: 'Too many requests' }, { status: 429 }),
      };
    }
    record.count += 1;
  } else {
    rateLimitMap.set(ip, { count: 1, resetTime: now + windowMs });
  }

  return { limited: false, response: null };
}
