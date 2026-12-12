import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

export interface BookingRecord {
  id: string;
  dateLabel: string;
  time: string;
  zone: string;
  guests: number;
  name: string;
  phone: string;
  preOrderTotal: number;
  preOrderItems: { name: string; qty: number; price: number }[];
  createdAt: string;
}

import os from 'os';

const DATA_FILE = process.env.VERCEL
  ? path.join(os.tmpdir(), 'the-wok-bookings.json')
  : path.join(process.cwd(), 'data', 'bookings.json');

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = String(body.name || '').trim();
    const phone = String(body.phone || '').trim();
    const dateLabel = String(body.dateLabel || '').trim();
    const time = String(body.time || '').trim();
    const zone = String(body.zone || '').trim();
    const guests = Number(body.guests || 2);

    if (!name || name.length < 2) {
      return NextResponse.json({ error: 'Please enter your name.' }, { status: 400 });
    }
    if (!phone || phone.replace(/\D/g, '').length < 7) {
      return NextResponse.json({ error: 'Please enter a valid phone number.' }, { status: 400 });
    }
    if (!dateLabel || !time || !zone) {
      return NextResponse.json({ error: 'Please pick a date, time, and seating zone.' }, { status: 400 });
    }

    const id = `WOK-${Math.floor(1000 + Math.random() * 9000)}`;
    const record: BookingRecord = {
      id,
      dateLabel,
      time,
      zone,
      guests: Math.max(1, Math.min(20, guests)),
      name,
      phone,
      preOrderTotal: Number(body.preOrderTotal || 0),
      preOrderItems: Array.isArray(body.preOrderItems) ? body.preOrderItems : [],
      createdAt: new Date().toISOString(),
    };

    await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
    let existing: BookingRecord[] = [];
    try {
      const raw = await fs.readFile(DATA_FILE, 'utf8');
      existing = JSON.parse(raw);
    } catch {
      existing = [];
    }
    existing.unshift(record);
    await fs.writeFile(DATA_FILE, JSON.stringify(existing.slice(0, 100), null, 2));

    return NextResponse.json({ ok: true, booking: record }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Could not process reservation.' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const raw = await fs.readFile(DATA_FILE, 'utf8');
    const bookings = JSON.parse(raw);
    return NextResponse.json({ bookings });
  } catch {
    return NextResponse.json({ bookings: [] });
  }
}
