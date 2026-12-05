import type { JamProduct } from '../data/products';

interface JamJarArtworkProps {
  product: JamProduct;
  className?: string;
}

export function JamJarArtwork({ product, className = '' }: JamJarArtworkProps) {
  const { jamColor, jamHighlight, jamDeep, bgTint, botanical } = product.artworkTheme;
  const gradId = `jam-grad-${product.id}`;
  const glassId = `glass-shine-${product.id}`;

  if (product.inDevelopment) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden ${className}`}
        style={{ backgroundColor: bgTint }}
      >
        <svg
          viewBox="0 0 320 340"
          className="h-full w-full max-w-[300px] select-none"
          role="img"
          aria-label={`Silueta de frasco en desarrollo para ${product.name}`}
        >
          {/* Subtle top editorial header matching product photography rhythm */}
          <text
            x="160"
            y="50"
            textAnchor="middle"
            fontSize="16"
            fontFamily="Fraunces, serif"
            fontStyle="italic"
            fill="#6E5A4F"
          >
            Próximamente
          </text>
          <text
            x="160"
            y="84"
            textAnchor="middle"
            fontSize="26"
            fontFamily="Fraunces, serif"
            fontWeight="600"
            fill="#4A2511"
            opacity="0.82"
          >
            Banano &amp; Café
          </text>

          {/* Ground shadow */}
          <ellipse cx="160" cy="292" rx="76" ry="11" fill="#2C1B10" opacity="0.09" />

          {/* Botanical silhouette accents behind jar */}
          <path
            d="M84 268 C58 238, 56 196, 78 172 C88 202, 92 234, 84 268 Z"
            fill="#6E5A4F"
            opacity="0.14"
          />
          <path
            d="M236 268 C262 238, 264 196, 242 172 C232 202, 228 234, 236 268 Z"
            fill="#6E5A4F"
            opacity="0.14"
          />

          {/* Jar Body Silhouette */}
          <rect
            x="100"
            y="142"
            width="120"
            height="140"
            rx="28"
            fill="#DED4C5"
            fillOpacity="0.65"
            stroke="#5A4538"
            strokeWidth="2.2"
            strokeDasharray="7 5"
          />

          {/* Glass Rim Silhouette */}
          <rect
            x="112"
            y="133"
            width="96"
            height="13"
            rx="6"
            fill="#E7DEC9"
            stroke="#5A4538"
            strokeWidth="1.8"
            strokeDasharray="5 4"
          />

          {/* Kraft Paper Lid & Twine Bow Silhouette */}
          <path
            d="M94 134 C96 110, 224 110, 226 134 L232 152 Q198 160 160 155 Q122 160 88 152 Z"
            fill="#D8CCB9"
            stroke="#5A4538"
            strokeWidth="2"
            strokeDasharray="6 4"
            strokeLinejoin="round"
          />
          <path
            d="M96 144 Q160 155 224 144"
            stroke="#6E5A4F"
            strokeWidth="2.6"
            fill="none"
            strokeLinecap="round"
            opacity="0.7"
          />
          {/* Twine bow silhouette */}
          <path
            d="M156 148 C139 132, 130 149, 154 150 M164 148 C181 132, 190 149, 166 150"
            stroke="#6E5A4F"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            opacity="0.7"
          />

          {/* Center Crest Label */}
          <ellipse
            cx="160"
            cy="214"
            rx="46"
            ry="37"
            fill="#FAF7F2"
            stroke="#5A4538"
            strokeWidth="1.6"
          />
          <text
            x="160"
            y="206"
            textAnchor="middle"
            fontSize="10"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="600"
            fill="#4A2511"
          >
            Producto en
          </text>
          <text
            x="160"
            y="220"
            textAnchor="middle"
            fontSize="10.5"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="700"
            fill="#4A2511"
          >
            desarrollo
          </text>
          <text
            x="160"
            y="235"
            textAnchor="middle"
            fontSize="8.5"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fill="#6E5A4F"
          >
            250 g
          </text>

          {/* Coffee beans & banana silhouette accents */}
          <ellipse cx="90" cy="280" rx="9" ry="6" transform="rotate(-24 90 280)" fill="#6E5A4F" opacity="0.45" />
          <ellipse cx="108" cy="284" rx="8.5" ry="5.5" transform="rotate(15 108 284)" fill="#6E5A4F" opacity="0.35" />
          <circle cx="228" cy="279" r="10" fill="#CFC3B0" stroke="#6E5A4F" strokeWidth="1.4" strokeDasharray="3 2" />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${className}`}
      style={{ backgroundColor: bgTint }}
    >
      <svg
        viewBox="0 0 320 240"
        className="h-full w-full max-w-[300px] select-none"
        role="img"
        aria-label={`Ilustración artesanal de ${product.name}`}
      >
        <defs>
          <linearGradient id={gradId} x1="0.15" y1="0" x2="0.85" y2="1">
            <stop offset="0%" stopColor={jamHighlight} />
            <stop offset="55%" stopColor={jamColor} />
            <stop offset="100%" stopColor={jamDeep} />
          </linearGradient>
          <linearGradient id={glassId} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>

        <ellipse cx="160" cy="204" rx="74" ry="11" fill="#2C1B10" opacity="0.10" />

        <rect
          x="104"
          y="64"
          width="112"
          height="132"
          rx="26"
          fill={`url(#${gradId})`}
          stroke="#4A2511"
          strokeWidth="2.5"
        />

        <rect
          x="114"
          y="55"
          width="92"
          height="14"
          rx="6"
          fill="#F5EADB"
          stroke="#4A2511"
          strokeWidth="2"
        />

        <rect x="116" y="78" width="16" height="102" rx="8" fill={`url(#${glassId})`} />

        <path
          d="M98 56 C100 34, 220 34, 222 56 L228 73 Q196 81 160 76 Q124 81 92 73 Z"
          fill="#E8D5B7"
          stroke="#5A2D0C"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M100 66 Q160 76 220 66"
          stroke="#8B5A2B"
          strokeWidth="3.2"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M156 69 C140 54, 132 70, 154 71 M164 69 C180 54, 188 70, 166 71"
          stroke="#8B5A2B"
          strokeWidth="2.4"
          fill="none"
          strokeLinecap="round"
        />

        <ellipse cx="160" cy="135" rx="40" ry="33" fill="#FAF3E3" stroke="#5A2D0C" strokeWidth="1.8" />
        <text x="160" y="130" textAnchor="middle" fontSize="11" fontFamily="Fraunces, serif" fontWeight="600" fill="#4A2511">
          Alma de
        </text>
        <text x="160" y="143" textAnchor="middle" fontSize="11" fontFamily="Fraunces, serif" fontWeight="600" fill="#4A2511">
          Campo
        </text>

        {botanical === 'mango-ginger' && (
          <g>
            <path d="M82 194 C82 178, 108 176, 112 192 C104 202, 86 202, 82 194 Z" fill="#F4A226" stroke="#8C4807" strokeWidth="1.4" />
            <ellipse cx="224" cy="192" rx="13" ry="8" transform="rotate(-12 224 192)" fill="#D9B98A" stroke="#7A5A32" strokeWidth="1.3" />
          </g>
        )}

        {botanical === 'pineapple-rosemary' && (
          <g>
            <path d="M86 196 L104 176 L112 198 Z" fill="#F2C14E" stroke="#8C6213" strokeWidth="1.4" />
            <path d="M214 196 L236 174 M222 188 L216 178 M228 182 L238 184" stroke="#2E5339" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        )}
      </svg>
    </div>
  );
}
