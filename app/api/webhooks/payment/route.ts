import { NextResponse } from 'next/server';

export async function POST() {
  return NextResponse.json({ received: true, type: 'payment' }, { status: 202 });
}
