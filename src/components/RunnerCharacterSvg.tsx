import React from 'react';
import { RunnerCharacter, RunnerMotionState } from '../types';

interface RunnerCharacterSvgProps {
  character: RunnerCharacter;
  motion?: RunnerMotionState;
  size?: number;
  className?: string;
}

export const RunnerCharacterSvg: React.FC<RunnerCharacterSvgProps> = ({
  character,
  motion = 'idle',
  size = 84,
  className = '',
}) => {
  const isMoving = motion === 'run' || motion === 'sprint';
  const isSprint = motion === 'sprint';
  const isCelebrate = motion === 'celebrate';
  const isStumble = motion === 'stumble';

  const bodyAnimClass =
    motion === 'sprint'
      ? 'animate-runner-sprint'
      : motion === 'run'
        ? 'animate-runner-run'
        : motion === 'stumble'
          ? 'animate-runner-stumble'
          : motion === 'celebrate'
            ? 'animate-runner-celebrate'
            : '';

  const legAClass = isSprint
    ? 'animate-leg-sprint-a'
    : isMoving
      ? 'animate-leg-a'
      : '';
  const legBClass = isSprint
    ? 'animate-leg-sprint-b'
    : isMoving
      ? 'animate-leg-b'
      : '';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${bodyAnimClass} ${className}`}
      aria-label={`Karakter pelari ${character.name}`}
    >
      <defs>
        <radialGradient id={`face-${character.id}`} cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#fde6d2" stopOpacity="0.65" />
          <stop offset="100%" stopColor={character.skinTone} />
        </radialGradient>
        <linearGradient id={`jersey-${character.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={character.jerseyColor} />
          <stop offset="100%" stopColor="#0f172a" stopOpacity="0.22" />
        </linearGradient>
      </defs>

      {/* Speed lines when sprinting */}
      {isSprint && (
        <g stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" opacity="0.85">
          <line x1="2" y1="36" x2="22" y2="36" />
          <line x1="6" y1="54" x2="28" y2="54" />
          <line x1="0" y1="72" x2="20" y2="72" />
        </g>
      )}

      {/* Stumble sweat / dizzy cue */}
      {isStumble && (
        <g>
          <path d="M90 22 C93 26, 93 31, 90 33 C87 31, 87 26, 90 22 Z" fill="#38bdf8" />
          <path d="M25 22 L33 18 M25 18 L33 22" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      )}

      {/* Ground Shadow */}
      <ellipse cx="60" cy="112" rx={isCelebrate ? 22 : 26} ry="5" fill="#0f172a" fillOpacity="0.18" />

      {/* Left/Back Leg */}
      <g className={legBClass} style={{ transformOrigin: '52px 80px' }}>
        <rect x="46" y="78" width="11" height="22" rx="5.5" fill={character.skinTone} />
        <rect x="45" y="76" width="13" height="10" rx="4" fill="#1e293b" />
        {/* Shoe */}
        <path d="M44 97 H62 C64 97 65 103 61 104 H44 C42 104 42 97 44 97 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <path d="M44 102 H63" stroke={character.jerseyColor} strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Right/Front Leg */}
      <g className={legAClass} style={{ transformOrigin: '67px 80px' }}>
        <rect x="62" y="78" width="11" height="22" rx="5.5" fill={character.skinTone} />
        <rect x="61" y="76" width="13" height="10" rx="4" fill="#1e293b" />
        {/* Shoe */}
        <path d="M60 97 H78 C80 97 81 103 77 104 H60 C58 104 58 97 60 97 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <path d="M60 102 H79" stroke={character.jerseyColor} strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Back Arm */}
      <g
        transform={
          isCelebrate
            ? 'rotate(-140 42 54)'
            : isMoving
              ? 'rotate(35 42 54)'
              : 'rotate(12 42 54)'
        }
      >
        <rect x="35" y="52" width="10" height="22" rx="5" fill={character.skinTone} />
        <rect x="34" y="50" width="12" height="10" rx="4" fill={character.jerseyColor} />
      </g>

      {/* Torso / Jersey */}
      <rect x="42" y="48" width="36" height="33" rx="12" fill={character.jerseyColor} />
      <rect x="42" y="48" width="36" height="33" rx="12" fill={`url(#jersey-${character.id})`} />
      {/* White Collar & Sport Stripe */}
      <path d="M51 48 Q60 55 69 48" stroke={character.jerseySecondary} strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <rect x="52" y="59" width="16" height="10" rx="3" fill={character.jerseySecondary} fillOpacity="0.92" />
      <circle cx="60" cy="64" r="3.2" fill={character.jerseyColor} />

      {/* Front Arm */}
      <g
        transform={
          isCelebrate
            ? 'rotate(140 78 54)'
            : isMoving
              ? 'rotate(-42 78 54)'
              : 'rotate(-12 78 54)'
        }
      >
        <rect x="75" y="52" width="10" height="22" rx="5" fill={character.skinTone} />
        <rect x="74" y="50" width="12" height="10" rx="4" fill={character.jerseyColor} />
      </g>

      {/* Head (3D Cute Proportion) */}
      <circle cx="60" cy="30" r="21" fill={character.skinTone} />
      <circle cx="60" cy="30" r="21" fill={`url(#face-${character.id})`} />

      {/* Ears */}
      <circle cx="39" cy="32" r="4.5" fill={character.skinTone} />
      <circle cx="81" cy="32" r="4.5" fill={character.skinTone} />

      {/* Hair */}
      {character.gender === 'boy' ? (
        <path
          d="M39 27 C39 13, 50 7, 62 8 C74 8, 82 16, 81 27 C77 20, 69 17, 60 18 C51 17, 43 20, 39 27 Z"
          fill={character.hairColor}
        />
      ) : (
        <>
          <path
            d="M38 29 C38 13, 50 7, 60 7 C72 7, 82 14, 82 29 C77 20, 68 17, 60 17 C51 17, 43 20, 38 29 Z"
            fill={character.hairColor}
          />
          {/* Cute ponytail / pigtails */}
          <circle cx="36" cy="24" r="7" fill={character.hairColor} />
          <circle cx="84" cy="24" r="7" fill={character.hairColor} />
        </>
      )}

      {/* Accessory */}
      {character.accessory === 'headband' && (
        <rect x="40" y="17" width="40" height="5" rx="2.5" fill={character.jerseyColor} />
      )}
      {character.accessory === 'ribbon' && (
        <g>
          <circle cx="42" cy="18" r="4" fill="#facc15" />
          <circle cx="78" cy="18" r="4" fill="#facc15" />
        </g>
      )}
      {character.accessory === 'cap' && (
        <g>
          <path d="M40 18 C43 9, 77 9, 80 18 Z" fill="#059669" />
          <path d="M60 16 H87 C89 16 89 20 84 20 H60 Z" fill="#fef08a" />
        </g>
      )}
      {character.accessory === 'visor' && (
        <path d="M42 18 H84 C86 18 85 22 80 22 H42 Z" fill="#ea580c" />
      )}

      {/* Rosy Cheeks */}
      <ellipse cx="47" cy="35" rx="4" ry="2.2" fill="#fb7185" fillOpacity="0.45" />
      <ellipse cx="73" cy="35" rx="4" ry="2.2" fill="#fb7185" fillOpacity="0.45" />

      {/* Eyes */}
      {isCelebrate ? (
        <g stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" fill="none">
          <path d="M48 30 Q51 26 54 30" />
          <path d="M66 30 Q69 26 72 30" />
        </g>
      ) : isStumble ? (
        <g stroke="#1e293b" strokeWidth="2.3" strokeLinecap="round">
          <path d="M48 27 L53 31 M53 27 L48 31" />
          <path d="M67 27 L72 31 M72 27 L67 31" />
        </g>
      ) : (
        <g>
          <circle cx="51" cy="29" r="3.4" fill="#0f172a" />
          <circle cx="69" cy="29" r="3.4" fill="#0f172a" />
          <circle cx="52.2" cy="27.8" r="1.2" fill="#ffffff" />
          <circle cx="70.2" cy="27.8" r="1.2" fill="#ffffff" />
        </g>
      )}

      {/* Mouth */}
      {isStumble ? (
        <path d="M54 40 Q60 36 66 40" stroke="#1e293b" strokeWidth="2.3" strokeLinecap="round" fill="none" />
      ) : isSprint || isCelebrate ? (
        <path d="M52 36 Q60 45 68 36 Z" fill="#e11d48" stroke="#1e293b" strokeWidth="1.5" />
      ) : (
        <path d="M53 37 Q60 43 67 37" stroke="#1e293b" strokeWidth="2.3" strokeLinecap="round" fill="none" />
      )}
    </svg>
  );
};
