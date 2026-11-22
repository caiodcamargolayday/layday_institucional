import { NextResponse } from 'next/server';
import { buildInitiateCheckoutEvent, sendToMetaCAPI } from '@/lib/metaCapi';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      eventId,
      eventSourceUrl,
      fbp,
      fbc,
      email,
      phone,
      firstName,
      lastName,
      country,
      contentName,
      currency,
      value,
      origin,
      testEventCode,
    } = body;

    if (!eventId) {
      return NextResponse.json(
        { error: 'Missing required field: eventId' },
        { status: 400 }
      );
    }

    // Extract real client IP
    const clientIp =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      request.headers.get('x-real-ip') ||
      null;

    const clientUserAgent = request.headers.get('user-agent') || null;

    const event = buildInitiateCheckoutEvent({
      eventId,
      eventSourceUrl: eventSourceUrl || 'https://www.laydayhostels.com/black-friday',
      clientIp,
      clientUserAgent,
      fbp,
      fbc,
      email,
      phone,
      firstName,
      lastName,
      country: country || 'id',
      contentName: contentName || 'Black Friday Direct Booking',
      currency: currency || 'IDR',
      value: value || 0,
    });

    await sendToMetaCAPI([event], origin || 'canggu', testEventCode || null);

    return NextResponse.json({ success: true, eventId });
  } catch (error) {
    console.error('[Meta CAPI InitiateCheckout Route] Error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
