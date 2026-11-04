import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const dynamic = 'force-static';

// Square companion to /social-image. Google shows search-result thumbnails in a small,
// roughly square tile, so this keeps the wordmark and card centred and large enough to read there.
const face = async () =>
  `data:image/png;base64,${(await readFile(join(process.cwd(), 'app', 'social-image', 'rayquaza-front-400.png'))).toString('base64')}`;

const CARD = { width: 470, height: 644 };

export async function GET() {
  const front = await face();
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', background: '#050507', backgroundImage: 'radial-gradient(circle at 50% 68%, rgba(212,175,55,0.34) 0%, rgba(255,43,43,0.12) 34%, rgba(5,5,7,0) 66%)', color: '#ede6d6', fontFamily: 'sans-serif', borderTop: '16px solid #ff2b2b', paddingTop: 70 }}>
      <div style={{ fontSize: 200, fontWeight: 700, letterSpacing: '-8px', color: '#ff2b2b', lineHeight: 1 }}>POKÉFAME</div>
      <div style={{ fontSize: 54, marginTop: 26 }}>Rare Pokémon cards</div>
      {/* eslint-disable-next-line @next/next/no-img-element -- Satori renders plain <img>; next/image does not apply */}
      <img alt="" src={front} width={CARD.width} height={CARD.height} style={{ marginTop: 56, transform: 'rotate(-4deg)' }} />
    </div>,
    { width: 1200, height: 1200 },
  );
}
