import { ImageResponse } from 'next/og';

export const size = {
  width: 180,
  height: 180,
};

export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          position: 'relative',
          alignItems: 'center',
          justifyContent: 'center',
          width: '100%',
          height: '100%',
          backgroundColor: '#4b0f12',
        }}
      >
        <div
          style={{
            display: 'flex',
            position: 'absolute',
            top: 54,
            left: 94,
            width: 17,
            height: 17,
            backgroundColor: '#d4a84c',
          }}
        />
        <div
          style={{
            display: 'flex',
            marginTop: 14,
            fontSize: 51,
            fontWeight: 700,
            lineHeight: 1,
            letterSpacing: '0.03em',
            color: '#f6f2ec',
          }}
        >
          SETU
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
