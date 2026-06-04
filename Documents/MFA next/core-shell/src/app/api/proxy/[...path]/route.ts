import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest, { params }: { params: Promise<{ path: string[] }> }) {
  const { path } = await params;
  return handleProxy(req, path);
}

export async function POST(req: NextRequest, { params }: { params: Promise<{ path: string[] }> }) {
  const { path } = await params;
  return handleProxy(req, path);
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ path: string[] }> }) {
  const { path } = await params;
  return handleProxy(req, path);
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ path: string[] }> }) {
  const { path } = await params;
  return handleProxy(req, path);
}

async function handleProxy(req: NextRequest, pathSegments: string[]) {
  const [targetApp, ...restSegments] = pathSegments;
  
  let targetUrl = '';
  if (targetApp === 'admin') {
    targetUrl = `http://localhost:3001/api/proxy/admin/${restSegments.join('/')}`;
  } else if (targetApp === 'analytics') {
    targetUrl = `http://localhost:3002/api/proxy/analytics/${restSegments.join('/')}`;
  } else if (targetApp === 'users') {
    targetUrl = `http://localhost:3003/api/proxy/users/${restSegments.join('/')}`;
  } else {
    return new NextResponse('Not Found', { status: 404 });
  }

  const searchParams = req.nextUrl.searchParams.toString();
  if (searchParams) {
    targetUrl += `?${searchParams}`;
  }

  console.log(`[Proxy] Forwarding to: ${targetUrl}`);

  try {
    const response = await fetch(targetUrl, {
      method: req.method,
      headers: {
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
        'Cache-Control': 'no-cache',
      },
      body: ['POST', 'PUT', 'PATCH'].includes(req.method) ? await req.blob() : undefined,
      cache: 'no-store'
    });

    const contentType = response.headers.get('content-type');
    let body;

    if (contentType?.includes('text/html')) {
      body = await response.text();
    } else {
      body = await response.blob();
    }

    const resHeaders = new Headers(response.headers);
    resHeaders.delete('content-encoding');
    resHeaders.delete('x-frame-options');

    return new NextResponse(body, {
      status: response.status,
      headers: resHeaders,
    });
  } catch (error) {
    console.error(`[Proxy Error] ${error}`);
    return new NextResponse('Proxy Error', { status: 502 });
  }
}
