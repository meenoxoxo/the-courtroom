import React from 'react';

// Define abbreviations for palette colors
const COLOR_PALETTE: Record<string, string> = {
  ' ': 'transparent',
  'k': '#111827', // Charcoal black
  'w': '#F9FAFB', // Cool white
  's': '#FDBA74', // Soft peach skin
  'p': '#F472B6', // Pink
  'r': '#EF4444', // Red
  'b': '#3B82F6', // Pixel Blue
  'g': '#10B981', // Emerald Green
  'y': '#FBBF24', // Sunny Yellow
  'v': '#8B5CF6', // Purple
  'd': '#78350F', // Wood brown
  'e': '#9CA3AF', // Steel Gray
  'c': '#06B6D4', // Cyan
  'o': '#F97316', // Orange
};

// 12x12 grids for custom pixel avatars
const AVATAR_PATTERNS: Record<string, string[]> = {
  client_wizard: [
    "   vvvvvv   ",
    "  vvvvvvvv  ",
    "  vvyyyyyvv ",
    "   vywwywv  ",
    "   eewwwee  ",
    "  essssssse ",
    " eskskskske ",
    "  essdwdsse ",
    "   sddwwds  ",
    "  wvwwvwwvw ",
    "  vvvvvvvvv ",
    "   vvvvvvv  "
  ],
  client_bandit: [
    "            ",
    "  kkkk kkkk  ",
    " kddddkkdddk ",
    " kdwddkkwdwk ",
    " kkkkkkkkkkk ",
    "kkkskskskskkk",
    "kkkkkkkkkkkkk",
    " kkskkkkkskk ",
    "  kkkkkkkkk  ",
    "   kkdkkdk   ",
    "   kdddddk   ",
    "    kkkkk    "
  ],
  client_alien: [
    "    g  g    ",
    "    g  g    ",
    "   gggggg   ",
    "  gggggggg  ",
    " gggggggggg ",
    " gwwgwwgwwg ",
    " gwkgwkgwkg ",
    " gggggggggg ",
    "  gggggggg  ",
    "   gggggg   ",
    "    g  g    ",
    "   gg  gg   "
  ],
  client_misty: [
    "   yy r ryy ",
    "  yyyyyyyyy ",
    "  yyyy r yy ",
    "   sssssss  ",
    "  ssws ssws ",
    "  ssks ssks ",
    "   sssssss  ",
    "    sdds    ",
    "   pppppp   ",
    "  pppppppp  ",
    "  pppppppp  ",
    "   pp  pp   "
  ],
  client_knight: [
    "    eeee    ",
    "   eeeeee   ",
    "  eeeeeeee  ",
    " eeeeeeeeee ",
    " eekkkkkkee ",
    " eekrkekrke ",
    " eeeeeeeeee ",
    "  eeeeeeee  ",
    "   eeddee   ",
    "  eeeeeeee  ",
    " eeeeeeeeee ",
    "  ee    ee  "
  ],
  client_slime: [
    "            ",
    "    cccc    ",
    "  cccccccc  ",
    " cccccccccc ",
    " cwcwwcwwcc ",
    " ckckkckkcc ",
    " cccccccccc ",
    " cccccccccc ",
    " cccccccccc ",
    " cccccccccc ",
    "cccccccccccc",
    " cccccccccc "
  ],
  // Lawyers
  lawyer_gavel: [
    "            ",
    "   kkkkkk   ",
    "  kkkkkkkk  ",
    " kkdwwwdkk  ",
    " kdsksksdkk ",
    " kdsksksdk  ",
    "  dsssssdd  ",
    "   dssdd    ",
    "  pppppppp  ",
    " pppppppppp ",
    " pppppppppp ",
    "  pp    pp  "
  ],
  lawyer_kitty: [
    "  k      k  ",
    " kk      kk ",
    "kkkkkkkkkkkk",
    "kwwkwwkwwkwwk",
    "kwwkwwkwwkwwk",
    "kwkwkwwkwkwk",
    "kkkkkkkkkkkk",
    " kskkkkskkk ",
    "  kkkkkkkk  ",
    "   gggggg   ",
    "  gggggggg  ",
    "   gg  gg   "
  ],
  lawyer_star: [
    "     yy     ",
    "    yyyy    ",
    "  yyyyyyyy  ",
    " yyyyyyyyyy ",
    " ywwywwywwy ",
    " ywkywkywky ",
    " yyyyyyyyyy ",
    "  yyyyyyyy  ",
    "   yyyyyy   ",
    "  bbbbbbbb  ",
    " bbbbbbbbbb ",
    "  bb    bb  "
  ],
  lawyer_chip: [
    "    vvvv    ",
    "   vvvvvv   ",
    "  vvvvvvvv  ",
    " vveeeeeevv ",
    " vewcewcwev ",
    " vekkekkkev ",
    " vveeeeeevv ",
    "  vvvvvvvv  ",
    "   vvvvvv   ",
    "  cccccccc  ",
    " cccccccccc ",
    "   cc  cc   "
  ],
  lawyer_bubblegum: [
    "     y      ",
    "    yvy     ",
    "  ppppppp   ",
    " ppppppppp  ",
    " ppssssppp  ",
    " ppskskpppp ",
    " ppsssspppp ",
    "  pppppppp  ",
    "  vvvvvvv   ",
    " pvvvvvvvv  ",
    "ppvvvvvvvvp ",
    " pvv   vvp  "
  ],
  lawyer_iceking: [
    "   y y y    ",
    "   yrvry    ",
    "   yyyyy    ",
    "  ccccccc   ",
    " cckckckcc  ",
    " cccoroccc  ",
    "  wwwwwww   ",
    " wwwwwwwww  ",
    " bbbbbbbbb  ",
    " bbbbbbbbb  ",
    "bbbbbbbbbbb ",
    " bb     bb  "
  ]
};

interface PixelAvatarProps {
  id: string; // ID mapping to AVATAR_PATTERNS
  size?: number; // Output size in pixels
  pixelSize?: number; // Size of each individual block
  className?: string;
  onClick?: () => void;
  hoverEffect?: boolean;
}

export const PixelAvatar: React.FC<PixelAvatarProps> = ({
  id,
  size = 64,
  pixelSize = 4,
  className = '',
  onClick,
  hoverEffect = false,
}) => {
  // Fallback pattern if ID is missing or invalid
  const grid = AVATAR_PATTERNS[id] || AVATAR_PATTERNS.client_slime;
  const cols = 12;
  const rows = 12;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${cols * pixelSize} ${rows * pixelSize}`}
      className={`shape-rendering-crisp-edges select-none ${className} ${
        onClick ? 'cursor-pointer hover:scale-110 active:scale-95 transition-transform' : ''
      } ${hoverEffect ? 'hover:animate-bounce' : ''}`}
      onClick={onClick}
      id={`pixel-avatar-${id}`}
    >
      <rect width={cols * pixelSize} height={rows * pixelSize} fill="transparent" />
      {grid.map((rowStr, y) => {
        return rowStr.split('').map((char, x) => {
          const color = COLOR_PALETTE[char] || 'transparent';
          if (color === 'transparent') return null;
          return (
            <rect
              key={`${x}-${y}`}
              x={x * pixelSize}
              y={y * pixelSize}
              width={pixelSize}
              height={pixelSize}
              fill={color}
              id={`pixel-${id}-${x}-${y}`}
            />
          );
        });
      })}
    </svg>
  );
};

export const getAvailableUserAvatars = () => [
  { id: 'client_wizard', name: 'Gavel Wizard' },
  { id: 'client_bandit', name: 'Cookie Bandit' },
  { id: 'client_alien', name: 'Alien Plaintiff' },
  { id: 'client_misty', name: 'Misty Chiptune' },
  { id: 'client_knight', name: 'Sir Blocky' },
  { id: 'client_slime', name: 'Plaintiff Slime' }
];

export const getLawyerAvatars = () => [
  { id: 'lawyer_gavel', name: 'Gavel G. Pixel' },
  { id: 'lawyer_kitty', name: 'Byte McKitty' },
  { id: 'lawyer_star', name: 'Justice Star' },
  { id: 'lawyer_chip', name: 'Lady Chiptune' },
  { id: 'lawyer_bubblegum', name: 'Princess Bubblegum' },
  { id: 'lawyer_iceking', name: 'The Ice King' }
];
