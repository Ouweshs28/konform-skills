import { db } from './db';

// Shared store, so the limit holds across server instances
export async function limitByIp(request: Request, max: number): Promise<boolean> {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0] ?? 'unknown';
  return db.rateLimit.hit(ip, { max, windowSeconds: 900 });
}
