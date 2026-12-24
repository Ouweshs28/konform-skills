import { NextResponse } from 'next/server';
import { db } from '../../../lib/db';

export async function POST(request: Request) {
  const { id, categories, version } = await request.json();
  await db.consent.create({ consent_id: id, categories, policy_version: version });
  return new NextResponse(null, { status: 204 });
}
