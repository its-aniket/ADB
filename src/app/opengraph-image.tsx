import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import sharp from 'sharp';

export const runtime = 'nodejs';

export const alt =
  'SETU Design Concepts — architecture, interiors and project management consultancy';

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/jpeg';

export default async function Image() {
  const renderBuffer = await readFile(
    join(process.cwd(), 'public/scenes/building-render.png')
  );
  const renderSrc = `data:image/png;base64,${renderBuffer.toString('base64')}`;

  const image = new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          width: '100%',
          height: '100%',
          backgroundColor: '#3a0d10',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            width: '46%',
            height: '100%',
            padding: 64,
            backgroundColor: '#3a0d10',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'flex-end',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    fontSize: 120,
                    fontWeight: 700,
                    lineHeight: 1,
                    letterSpacing: '0.04em',
                    color: '#f6f2ec',
                  }}
                >
                  SETU
                </div>
                <div
                  style={{
                    display: 'flex',
                    width: 14,
                    height: 14,
                    marginLeft: 12,
                    marginBottom: 14,
                    backgroundColor: '#d4a84c',
                  }}
                />
              </div>
              <div
                style={{
                  display: 'flex',
                  marginTop: 12,
                  fontSize: 15,
                  fontWeight: 600,
                  lineHeight: 1.2,
                  letterSpacing: '0.28em',
                  color: '#d4a84c',
                }}
              >
                DESIGN CONCEPTS
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                width: 84,
                height: 2,
                marginTop: 40,
                backgroundColor: '#d4a84c',
              }}
            />

            <div
              style={{
                display: 'flex',
                width: '100%',
                marginTop: 32,
                fontSize: 38,
                fontWeight: 400,
                lineHeight: 1.28,
                color: '#f6f2ec',
              }}
            >
              Connecting ideas. Creating possibilities.
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              fontSize: 22,
              fontWeight: 400,
              lineHeight: 1.3,
              letterSpacing: '0.06em',
              color: '#d9c9c4',
            }}
          >
            Architecture · Interiors · PMC
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            position: 'relative',
            width: '54%',
            height: '100%',
            overflow: 'hidden',
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={renderSrc}
            alt=""
            width={648}
            height={630}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
          <div
            style={{
              display: 'flex',
              position: 'absolute',
              top: 0,
              left: 0,
              bottom: 0,
              width: 120,
              backgroundImage:
                'linear-gradient(to right, #3a0d10, rgba(58, 13, 16, 0))',
            }}
          />
        </div>
      </div>
    ),
    {
      ...size,
    }
  );

  const jpeg = await sharp(Buffer.from(await image.arrayBuffer()))
    .jpeg({ quality: 82, mozjpeg: true })
    .toBuffer();

  return new Response(new Uint8Array(jpeg), {
    headers: {
      'Content-Type': contentType,
      'Cache-Control': 'public, max-age=86400, s-maxage=604800',
    },
  });
}
