interface LetterIllustrationProps {
  char: string;
  word: string;
}

export function LetterIllustration({char, word}: LetterIllustrationProps) {
  // Hand-crafted picture-book SVG illustrations for core children's vocabulary
  switch (char) {
    case 'আ':
    case 'M':
      // Mango (আম / Mango)
      return (
        <svg viewBox="0 0 96 96" className="w-20 h-20" aria-label={word}>
          <path
            d="M48 18 C54 12, 66 12, 70 18 C64 24, 54 24, 48 18 Z"
            fill="#16A34A"
          />
          <path d="M48 14 L48 25" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
          <path
            d="M48 24 C68 24, 76 44, 68 64 C62 78, 44 82, 34 74 C24 66, 24 44, 34 30 C40 24, 44 24, 48 24 Z"
            fill="#F59E0B"
            stroke="#D97706"
            strokeWidth="2.5"
          />
          <ellipse cx="42" cy="42" rx="5" ry="10" fill="#FDE68A" opacity="0.7" transform="rotate(-18 42 42)" />
        </svg>
      );

    case 'A':
      // Red Apple
      return (
        <svg viewBox="0 0 96 96" className="w-20 h-20" aria-label={word}>
          <path d="M48 18 L52 28" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
          <path d="M51 20 C59 12, 69 14, 71 21 C63 26, 56 25, 51 20 Z" fill="#16A34A" />
          <path
            d="M48 30 C62 24, 76 34, 74 54 C72 70, 60 80, 48 77 C36 80, 24 70, 22 54 C20 34, 34 24, 48 30 Z"
            fill="#EF4444"
            stroke="#B91C1C"
            strokeWidth="2.5"
          />
          <ellipse cx="35" cy="45" rx="4" ry="9" fill="#FCA5A5" opacity="0.65" transform="rotate(-15 35 45)" />
        </svg>
      );

    case 'ই':
    case 'F':
      // Smiling Fish (ইলিশ / Fish)
      return (
        <svg viewBox="0 0 96 96" className="w-20 h-20" aria-label={word}>
          <path d="M68 48 L86 33 L82 48 L86 63 Z" fill="#0284C7" />
          <ellipse cx="44" cy="48" rx="28" ry="19" fill="#38BDF8" stroke="#0369A1" strokeWidth="2.5" />
          <path d="M40 29 C46 18, 56 20, 56 29" fill="#0284C7" />
          <circle cx="28" cy="44" r="3.5" fill="#0F172A" />
          <circle cx="27" cy="43" r="1.2" fill="#FFFFFF" />
          <path d="M24 53 Q30 57 36 53" fill="none" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'ন':
      // Boat (নৌকা)
      return (
        <svg viewBox="0 0 96 96" className="w-20 h-20" aria-label={word}>
          <path d="M48 18 L48 58 L72 52 Z" fill="#F59E0B" stroke="#D97706" strokeWidth="2" />
          <path d="M46 22 L28 52 L46 52 Z" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
          <path d="M16 58 L80 58 L68 74 L28 74 Z" fill="#92400E" stroke="#78350F" strokeWidth="2.5" />
          <path d="M12 78 Q30 72 48 78 T84 78" fill="none" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'ফ':
      // Flower (ফুল)
      return (
        <svg viewBox="0 0 96 96" className="w-20 h-20" aria-label={word}>
          <path d="M48 50 L48 84" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" />
          <path d="M48 68 C60 62, 66 66, 62 74 C56 76, 50 74, 48 68 Z" fill="#22C55E" />
          <circle cx="48" cy="24" r="11" fill="#F43F5E" />
          <circle cx="62" cy="36" r="11" fill="#FB7185" />
          <circle cx="56" cy="52" r="11" fill="#F43F5E" />
          <circle cx="40" cy="52" r="11" fill="#FB7185" />
          <circle cx="34" cy="36" r="11" fill="#F43F5E" />
          <circle cx="48" cy="40" r="10" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
        </svg>
      );

    case 'ছ':
    case 'U':
      // Umbrella (ছাতা / Umbrella)
      return (
        <svg viewBox="0 0 96 96" className="w-20 h-20" aria-label={word}>
          <path d="M48 18 L48 72 C48 79, 40 81, 37 75" fill="none" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
          <path
            d="M16 48 C18 26, 78 26, 80 48 Q70 42 64 48 Q56 42 48 48 Q40 42 32 48 Q24 42 16 48 Z"
            fill="#0D9488"
            stroke="#0F766E"
            strokeWidth="2.5"
          />
          <path d="M48 28 Q38 36 32 48" fill="none" stroke="#99F6E4" strokeWidth="2" />
          <path d="M48 28 Q58 36 64 48" fill="none" stroke="#99F6E4" strokeWidth="2" />
        </svg>
      );

    case 'S':
      // Smiling Sun
      return (
        <svg viewBox="0 0 96 96" className="w-20 h-20" aria-label={word}>
          <g stroke="#F59E0B" strokeWidth="4" strokeLinecap="round">
            <line x1="48" y1="10" x2="48" y2="20" />
            <line x1="48" y1="76" x2="48" y2="86" />
            <line x1="10" y1="48" x2="20" y2="48" />
            <line x1="76" y1="48" x2="86" y2="48" />
            <line x1="21" y1="21" x2="28" y2="28" />
            <line x1="68" y1="68" x2="75" y2="75" />
            <line x1="75" y1="21" x2="68" y2="28" />
            <line x1="28" y1="68" x2="21" y2="75" />
          </g>
          <circle cx="48" cy="48" r="21" fill="#FACC15" stroke="#D97706" strokeWidth="2.5" />
          <circle cx="41" cy="44" r="2.5" fill="#78350F" />
          <circle cx="55" cy="44" r="2.5" fill="#78350F" />
          <path d="M41 53 Q48 59 55 53" fill="none" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'B':
      // Colorful Ball
      return (
        <svg viewBox="0 0 96 96" className="w-20 h-20" aria-label={word}>
          <circle cx="48" cy="48" r="28" fill="#F97316" stroke="#C2410C" strokeWidth="2.5" />
          <path d="M26 30 Q48 48 26 66" fill="none" stroke="#FEF3C7" strokeWidth="4" />
          <path d="M70 30 Q48 48 70 66" fill="none" stroke="#FEF3C7" strokeWidth="4" />
          <line x1="20" y1="48" x2="76" y2="48" stroke="#FEF3C7" strokeWidth="4" />
        </svg>
      );

    case 'K':
      // Flying Kite
      return (
        <svg viewBox="0 0 96 96" className="w-20 h-20" aria-label={word}>
          <polygon points="48,14 74,42 48,70 22,42" fill="#0EA5E9" stroke="#0369A1" strokeWidth="2.5" />
          <polygon points="48,14 74,42 48,42" fill="#FACC15" />
          <polygon points="22,42 48,42 48,70" fill="#F43F5E" />
          <line x1="48" y1="14" x2="48" y2="70" stroke="#0F172A" strokeWidth="1.5" />
          <line x1="22" y1="42" x2="74" y2="42" stroke="#0F172A" strokeWidth="1.5" />
          <path d="M48 70 Q58 78 46 84 T56 90" fill="none" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'ঘ':
    case 'W':
      // Clock / Watch (ঘড়ি / Watch)
      return (
        <svg viewBox="0 0 96 96" className="w-20 h-20" aria-label={word}>
          <circle cx="48" cy="48" r="28" fill="#E0F2FE" stroke="#0284C7" strokeWidth="4" />
          <circle cx="48" cy="48" r="22" fill="#FFFFFF" />
          <line x1="48" y1="48" x2="48" y2="33" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="48" y1="48" x2="60" y2="52" stroke="#DC2626" strokeWidth="3" strokeLinecap="round" />
          <circle cx="48" cy="48" r="3" fill="#0F172A" />
        </svg>
      );

    case 'ব':
      // Open Book (বই)
      return (
        <svg viewBox="0 0 96 96" className="w-20 h-20" aria-label={word}>
          <path d="M16 26 Q32 22 48 30 L48 74 Q32 66 16 70 Z" fill="#FFFFFF" stroke="#0D9488" strokeWidth="3" />
          <path d="M80 26 Q64 22 48 30 L48 74 Q64 66 80 70 Z" fill="#F0FDFA" stroke="#0D9488" strokeWidth="3" />
          <line x1="24" y1="40" x2="40" y2="42" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="24" y1="50" x2="40" y2="52" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="56" y1="42" x2="72" y2="40" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="56" y1="52" x2="72" y2="50" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'ক':
      // Banana (কলা)
      return (
        <svg viewBox="0 0 96 96" className="w-20 h-20" aria-label={word}>
          <path
            d="M24 62 C36 74, 66 68, 74 34 C76 26, 70 22, 67 26 C60 48, 42 56, 26 54 C21 54, 20 58, 24 62 Z"
            fill="#FACC15"
            stroke="#CA8A04"
            strokeWidth="2.5"
          />
          <path d="M68 25 L72 20" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    default:
      // Cheerful Star & Spark Badge for all other letters
      return (
        <svg viewBox="0 0 96 96" className="w-20 h-20" aria-label={word}>
          <circle cx="48" cy="48" r="32" fill="#F0FDFA" stroke="#99F6E4" strokeWidth="2.5" />
          <text
            x="48"
            y="56"
            textAnchor="middle"
            fontSize="36"
            fontWeight="700"
            fill="#0F766E"
            fontFamily="Hind Siliguri, Fredoka, sans-serif"
          >
            {char}
          </text>
        </svg>
      );
  }
}
