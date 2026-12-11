import fs from 'node:fs';
import path from 'node:path';
import { Readable } from 'node:stream';
import { NextResponse } from 'next/server';
import { ALLOWED_MEDIA_CATEGORIES } from '@/lib/assets';
import { getVerifiedServerSession } from '@/lib/auth';

const MIME_MAP: Record<string, string> = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.mp4': 'video/mp4',
  '.wav': 'audio/wav',
};

export async function GET(
  req: Request,
  context: { params: Promise<{ slug: string[] }> }
) {
  const session = await getVerifiedServerSession();
  if (!session) {
    return NextResponse.json(
      { error: 'Unauthorized: Classified clearance required.' },
      { status: 401, headers: { 'Cache-Control': 'private, no-store' } }
    );
  }

  const { slug } = await context.params;
  if (!Array.isArray(slug) || slug.length !== 2) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  const [category, filename] = slug;
  const allowed = ALLOWED_MEDIA_CATEGORIES[category];
  if (!allowed || !allowed.has(filename)) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  const filePath = path.join(process.cwd(), 'private-assets', category, filename);
  if (!fs.existsSync(filePath)) {
    return NextResponse.json({ error: 'Asset missing on server' }, { status: 404 });
  }

  const stat = fs.statSync(filePath);
  const fileSize = stat.size;
  const ext = path.extname(filename).toLowerCase();
  const contentType = MIME_MAP[ext] || 'application/octet-stream';
  const rangeHeader = req.headers.get('range');

  if (rangeHeader) {
    const match = /bytes=(\d*)-(\d*)/.exec(rangeHeader);
    if (!match) {
      return new NextResponse('Invalid Range', {
        status: 416,
        headers: { 'Content-Range': `bytes */${fileSize}` },
      });
    }

    const start = match[1] ? parseInt(match[1], 10) : 0;
    const end = match[2] ? Math.min(parseInt(match[2], 10), fileSize - 1) : fileSize - 1;

    if (Number.isNaN(start) || Number.isNaN(end) || start > end || start >= fileSize) {
      return new NextResponse('Range Not Satisfiable', {
        status: 416,
        headers: { 'Content-Range': `bytes */${fileSize}` },
      });
    }

    const chunkSize = end - start + 1;
    const stream = fs.createReadStream(filePath, { start, end });
    const webStream = Readable.toWeb(stream) as ReadableStream<Uint8Array>;

    return new NextResponse(webStream, {
      status: 206,
      headers: {
        'Content-Range': `bytes ${start}-${end}/${fileSize}`,
        'Accept-Ranges': 'bytes',
        'Content-Length': String(chunkSize),
        'Content-Type': contentType,
        'Cache-Control': 'private, no-store',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  }

  const stream = fs.createReadStream(filePath);
  const webStream = Readable.toWeb(stream) as ReadableStream<Uint8Array>;
  return new NextResponse(webStream, {
    status: 200,
    headers: {
      'Accept-Ranges': 'bytes',
      'Content-Length': String(fileSize),
      'Content-Type': contentType,
      'Cache-Control': 'private, no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

