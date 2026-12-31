import { useState } from 'react';
import type { GarmentArt, ProductImage } from '../types/store';
import { resolveAssetUrl } from '../utils/assets';

interface GarmentVisualProps {
  image: ProductImage;
  title: string;
  className?: string;
  imgClassName?: string;
  showCaption?: boolean;
}

function getIsDarkColor(hex: string): boolean {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance < 0.45;
}

function GarmentSilhouette({
  artType = 'kurta-set',
  fillHex = '#efe9dc',
}: {
  artType?: GarmentArt;
  fillHex?: string;
}) {
  const dark = getIsDarkColor(fillHex);
  const stroke = dark ? '#eae4d8' : '#2f2c27';
  const accent = dark ? '#d2ba80' : '#9a7d3e';
  const foldStroke = dark ? 'rgba(255,255,255,0.22)' : 'rgba(47,44,39,0.22)';

  switch (artType) {
    case 'saree':
      return (
        <svg viewBox="0 0 240 300" className="w-full h-full" aria-hidden="true">
          <path
            d="M84 54 L156 54 L168 248 L72 248 Z"
            fill={fillHex}
            stroke={stroke}
            strokeWidth="1.2"
          />
          <path
            d="M86 58 L142 200 L166 248"
            fill="none"
            stroke={accent}
            strokeWidth="2.5"
          />
          <path
            d="M78 232 L168 232 M78 238 L168 238"
            fill="none"
            stroke={accent}
            strokeWidth="1.5"
          />
          <path
            d="M105 90 L105 248 M120 110 L120 248 M135 130 L135 248"
            fill="none"
            stroke={foldStroke}
            strokeWidth="0.9"
          />
          <path
            d="M82 54 Q120 72 158 54"
            fill="none"
            stroke={accent}
            strokeWidth="1.3"
          />
        </svg>
      );
    case 'coord':
      return (
        <svg viewBox="0 0 240 300" className="w-full h-full" aria-hidden="true">
          <path
            d="M92 46 L148 46 L166 74 L156 146 L146 144 L142 98 L142 158 L98 158 L98 98 L94 144 L84 146 L74 74 Z"
            fill={fillHex}
            stroke={stroke}
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path
            d="M108 46 Q120 58 132 46"
            fill="none"
            stroke={stroke}
            strokeWidth="1.2"
          />
          <line x1="120" y1="53" x2="120" y2="112" stroke={accent} strokeWidth="1" />
          <circle cx="120" cy="68" r="1.8" fill={accent} />
          <circle cx="120" cy="84" r="1.8" fill={accent} />
          <circle cx="120" cy="100" r="1.8" fill={accent} />
          <path
            d="M99 166 L141 166 L147 262 L125 262 L120 198 L115 262 L93 262 Z"
            fill={fillHex}
            stroke={stroke}
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <line x1="99" y1="176" x2="141" y2="176" stroke={foldStroke} strokeWidth="1" />
        </svg>
      );
    case 'trousers':
      return (
        <svg viewBox="0 0 240 300" className="w-full h-full" aria-hidden="true">
          <path
            d="M84 54 L156 54 L164 252 L130 252 L120 120 L110 252 L76 252 Z"
            fill={fillHex}
            stroke={stroke}
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <line x1="84" y1="68" x2="156" y2="68" stroke={stroke} strokeWidth="1" />
          <line x1="120" y1="68" x2="120" y2="118" stroke={foldStroke} strokeWidth="1" />
          <line x1="104" y1="68" x2="100" y2="246" stroke={foldStroke} strokeWidth="0.9" />
          <line x1="136" y1="68" x2="140" y2="246" stroke={foldStroke} strokeWidth="0.9" />
          <rect x="88" y="58" width="12" height="5" fill="none" stroke={accent} strokeWidth="1.1" />
          <rect x="140" y="58" width="12" height="5" fill="none" stroke={accent} strokeWidth="1.1" />
        </svg>
      );
    case 'men-kurta':
    case 'kids-kurta':
      return (
        <svg viewBox="0 0 240 300" className="w-full h-full" aria-hidden="true">
          <path
            d="M94 50 L146 50 L172 80 L160 170 L147 166 L142 104 L146 244 L94 244 L98 104 L93 166 L80 170 L68 80 Z"
            fill={fillHex}
            stroke={stroke}
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path
            d="M106 50 L106 58 Q120 66 134 58 L134 50"
            fill="none"
            stroke={stroke}
            strokeWidth="1.2"
          />
          <line x1="120" y1="62" x2="120" y2="132" stroke={accent} strokeWidth="1.1" />
          <line x1="106" y1="74" x2="106" y2="122" stroke={foldStroke} strokeWidth="0.9" />
          <line x1="112" y1="74" x2="112" y2="122" stroke={foldStroke} strokeWidth="0.9" />
          <line x1="128" y1="74" x2="128" y2="122" stroke={foldStroke} strokeWidth="0.9" />
          <line x1="134" y1="74" x2="134" y2="122" stroke={foldStroke} strokeWidth="0.9" />
          <line x1="94" y1="234" x2="146" y2="234" stroke={accent} strokeWidth="1.2" />
        </svg>
      );
    case 'nehru-jacket':
    case 'kids-vest':
      return (
        <svg viewBox="0 0 240 300" className="w-full h-full" aria-hidden="true">
          <path
            d="M90 54 L150 54 L160 88 L156 232 L84 232 L80 88 Z"
            fill={fillHex}
            stroke={stroke}
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path
            d="M105 54 Q120 68 135 54"
            fill="none"
            stroke={stroke}
            strokeWidth="1.2"
          />
          <line x1="120" y1="60" x2="120" y2="232" stroke={stroke} strokeWidth="1.1" />
          {[82, 106, 130, 154, 178].map((y) => (
            <circle key={y} cx="120" cy={y} r="2.2" fill={accent} />
          ))}
          <rect x="130" y="96" width="16" height="4" fill="none" stroke={accent} strokeWidth="1" />
          <path
            d="M92 178 L112 178 M128 178 L148 178"
            stroke={foldStroke}
            strokeWidth="1.1"
          />
        </svg>
      );
    case 'frock':
      return (
        <svg viewBox="0 0 240 300" className="w-full h-full" aria-hidden="true">
          <path
            d="M98 54 L142 54 L160 76 L146 92 L138 82 L144 128 L178 242 L62 242 L96 128 L102 82 L94 92 L80 76 Z"
            fill={fillHex}
            stroke={stroke}
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path
            d="M106 54 Q120 68 134 54"
            fill="none"
            stroke={stroke}
            strokeWidth="1.2"
          />
          <line x1="96" y1="128" x2="144" y2="128" stroke={accent} strokeWidth="1.4" />
          <path
            d="M106 128 L94 242 M120 128 L120 242 M134 128 L146 242"
            stroke={foldStroke}
            strokeWidth="0.9"
          />
          {[184, 212].map((y) => (
            <g key={y}>
              <circle cx="96" cy={y} r="2" fill={accent} />
              <circle cx="120" cy={y + 8} r="2" fill={accent} />
              <circle cx="144" cy={y} r="2" fill={accent} />
            </g>
          ))}
          <line x1="68" y1="230" x2="172" y2="230" stroke={accent} strokeWidth="1.3" />
        </svg>
      );
    case 'lehenga':
      return (
        <svg viewBox="0 0 240 300" className="w-full h-full" aria-hidden="true">
          <path
            d="M98 48 L142 48 L156 72 L144 84 L138 76 L138 110 L102 110 L102 76 L96 84 L84 72 Z"
            fill={fillHex}
            stroke={stroke}
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path
            d="M106 48 Q120 62 134 48"
            fill="none"
            stroke={accent}
            strokeWidth="1.2"
          />
          <path
            d="M98 124 L142 124 L178 248 L62 248 Z"
            fill={fillHex}
            stroke={stroke}
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <line x1="98" y1="130" x2="142" y2="130" stroke={accent} strokeWidth="1.5" />
          <path
            d="M108 130 L88 248 M120 130 L120 248 M132 130 L152 248"
            stroke={foldStroke}
            strokeWidth="0.9"
          />
          <line x1="66" y1="230" x2="174" y2="230" stroke={accent} strokeWidth="1.8" />
          <line x1="64" y1="238" x2="176" y2="238" stroke={accent} strokeWidth="1.1" />
        </svg>
      );
    case 'linen-shirt':
    default:
      return (
        <svg viewBox="0 0 240 300" className="w-full h-full" aria-hidden="true">
          <path
            d="M92 52 L148 52 L176 88 L162 178 L148 174 L144 108 L144 236 L96 236 L96 108 L92 174 L78 178 L64 88 Z"
            fill={fillHex}
            stroke={stroke}
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path
            d="M105 52 Q120 66 135 52"
            fill="none"
            stroke={stroke}
            strokeWidth="1.2"
          />
          <line x1="120" y1="59" x2="120" y2="236" stroke={foldStroke} strokeWidth="1" />
          {[76, 102, 128, 154, 180, 206].map((y) => (
            <circle key={y} cx="120" cy={y} r="1.8" fill={accent} />
          ))}
          <path
            d="M94 224 Q120 240 146 224"
            fill="none"
            stroke={accent}
            strokeWidth="1"
          />
        </svg>
      );
  }
}

export function GarmentVisual({
  image,
  title,
  className = '',
  imgClassName = '',
  showCaption = false,
}: GarmentVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const shouldShowPhoto = image.kind === 'photo' && Boolean(image.src) && !imgFailed;

  if (shouldShowPhoto && image.src) {
    return (
      <div className={`relative overflow-hidden bg-ivory-deep ${className}`}>
        <img
          src={resolveAssetUrl(image.src)}
          alt={image.alt || title}
          referrerPolicy="no-referrer"
          loading="lazy"
          style={image.focus ? { objectPosition: image.focus } : undefined}
          onError={() => setImgFailed(true)}
          className={`w-full h-full object-cover ${imgClassName}`}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-ivory-deep flex flex-col items-center justify-center p-6 ${className}`}
      role="img"
      aria-label={image.alt || title}
    >
      {/* Subtle woven linen grid backdrop */}
      <div
        className="absolute inset-0 opacity-35 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(154,125,62,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(154,125,62,0.14) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      <div className="relative z-10 w-full h-full flex flex-col items-center justify-between border border-linen/90 bg-ivory/70 px-4 py-5">
        <div className="w-full flex items-center justify-between text-[10px] tracking-[0.14em] uppercase text-muted">
          <span>Siara Atelier</span>
          <span
            className="w-3.5 h-3.5 rounded-full border border-charcoal/20"
            style={{ backgroundColor: image.swatchHex || '#efe9dc' }}
            aria-hidden="true"
          />
        </div>

        <div className="w-full flex-1 min-h-0 flex items-center justify-center py-2">
          <GarmentSilhouette artType={image.artType} fillHex={image.swatchHex} />
        </div>

        <div className="w-full text-center border-t border-linen pt-2.5">
          <p className="font-serif text-xs text-charcoal truncate">{title}</p>
          {showCaption && image.caption && (
            <p className="text-[11px] text-muted mt-0.5 truncate">{image.caption}</p>
          )}
        </div>
      </div>
    </div>
  );
}
