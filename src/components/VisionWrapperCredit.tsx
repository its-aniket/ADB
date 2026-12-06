import Image from 'next/image';

// "Powered by VisionWrapper" credit strip — the last row of the site footer.
// Light-footer variant: /public/brand/visionwrapper-logo-black.png (369×72, trimmed).
// In that image the wordmark baseline sits 17/72 up from the bottom; LOGO_BASELINE_PAD puts
// "Powered by" (Geist, 12px, line-height 1) on that same baseline at LOGO_HEIGHT = 22.
// If the logo height or font changes, re-measure the padding.
const LOGO_HEIGHT = 22;
const LOGO_BASELINE_PAD = 3.6;

export default function VisionWrapperCredit() {
  return (
    <div className="vw-credit">
      <a
        href="https://visionwrapper.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Powered by VisionWrapper (opens visionwrapper.com)"
      >
        <span style={{ fontSize: 12, lineHeight: 1, paddingBottom: LOGO_BASELINE_PAD }}>Powered by</span>
        <Image
          src="/brand/visionwrapper-logo-black.png"
          alt=""
          width={369}
          height={72}
          style={{ height: LOGO_HEIGHT, width: 'auto' }}
        />
      </a>
    </div>
  );
}
