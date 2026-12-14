import React from 'react';

export default function ProductIllustration({ type, className = 'w-full h-56' }) {
  switch (type) {
    case 'boat':
      return (
        <svg viewBox="0 0 320 220" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="320" height="220" rx="16" fill="#F4EDE2" />
          <circle cx="160" cy="110" r="76" fill="#E6D8C3" fillOpacity="0.6" />
          {/* Curved Bamboo Boat Platter */}
          <path
            d="M42 122C74 166 246 166 278 122C242 136 78 136 42 122Z"
            fill="#C59B48"
            stroke="#2E4033"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M42 122C82 104 238 104 278 122C242 136 78 136 42 122Z"
            fill="#DFBE7D"
            stroke="#2E4033"
            strokeWidth="2.5"
          />
          {/* Subtle Kalka Paisley Motifs */}
          <path
            d="M126 138C132 132 142 134 140 142C138 148 129 147 128 142"
            stroke="#2E4033"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M160 141C166 135 176 137 174 145C172 151 163 150 162 145"
            stroke="#2E4033"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M194 138C200 132 210 134 208 142C206 148 197 147 196 142"
            stroke="#2E4033"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          {/* Bamboo Node Lines */}
          <line x1="108" y1="127" x2="105" y2="147" stroke="#8C6523" strokeWidth="1.5" />
          <line x1="212" y1="127" x2="215" y2="147" stroke="#8C6523" strokeWidth="1.5" />
        </svg>
      );

    case 'lamp':
      return (
        <svg viewBox="0 0 320 220" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="320" height="220" rx="16" fill="#F4EDE2" />
          <circle cx="160" cy="126" r="68" fill="#FDE68A" fillOpacity="0.45" />
          {/* Cord */}
          <line x1="160" y1="16" x2="160" y2="54" stroke="#2E4033" strokeWidth="2.5" />
          <rect x="150" y="50" width="20" height="10" rx="3" fill="#2E4033" />
          {/* Woven Bell Shade */}
          <path
            d="M142 60C110 74 88 112 86 152H234C232 112 210 74 178 60H142Z"
            fill="#D4BC94"
            stroke="#2E4033"
            strokeWidth="2.5"
          />
          {/* Inner Warm Glow */}
          <ellipse cx="160" cy="152" rx="74" ry="12" fill="#F59E0B" fillOpacity="0.35" stroke="#2E4033" strokeWidth="2" />
          {/* Lattice Weave Ribs */}
          <path d="M150 60C130 85 118 118 116 152" stroke="#2E4033" strokeWidth="1.5" />
          <path d="M170 60C190 85 202 118 204 152" stroke="#2E4033" strokeWidth="1.5" />
          <path d="M160 60V152" stroke="#2E4033" strokeWidth="1.5" />
          <path d="M104 104H216" stroke="#8C6523" strokeWidth="1.4" strokeDasharray="4 3" />
          <path d="M92 128H228" stroke="#8C6523" strokeWidth="1.4" strokeDasharray="4 3" />
        </svg>
      );

    case 'flask':
      return (
        <svg viewBox="0 0 320 220" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="320" height="220" rx="16" fill="#F4EDE2" />
          <circle cx="160" cy="110" r="74" fill="#E6D8C3" fillOpacity="0.6" />
          {/* Steel Rim & Cap */}
          <rect x="136" y="34" width="48" height="22" rx="6" fill="#C59B48" stroke="#2E4033" strokeWidth="2.5" />
          <rect x="134" y="56" width="52" height="8" rx="2" fill="#CBD5E1" stroke="#2E4033" strokeWidth="2" />
          {/* Bamboo Body */}
          <rect x="132" y="64" width="56" height="114" rx="10" fill="#D4BC94" stroke="#2E4033" strokeWidth="2.5" />
          {/* Bamboo Grain & Node */}
          <line x1="132" y1="118" x2="188" y2="118" stroke="#8C6523" strokeWidth="2" />
          <path d="M148 82V104M172 132V162" stroke="#A67C32" strokeWidth="1.5" strokeLinecap="round" />
          {/* Leaf Emblem */}
          <path
            d="M160 86C168 86 172 94 160 104C148 94 152 86 160 86Z"
            fill="#3D5A45"
          />
          {/* Steel Base */}
          <rect x="134" y="176" width="52" height="8" rx="3" fill="#CBD5E1" stroke="#2E4033" strokeWidth="2" />
        </svg>
      );

    case 'desk':
      return (
        <svg viewBox="0 0 320 220" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="320" height="220" rx="16" fill="#F4EDE2" />
          <circle cx="160" cy="115" r="72" fill="#E6D8C3" fillOpacity="0.6" />
          {/* Pencils & Ruler */}
          <rect x="96" y="56" width="8" height="58" rx="2" transform="rotate(-8 96 56)" fill="#3D5A45" stroke="#2E4033" strokeWidth="1.8" />
          <rect x="114" y="52" width="8" height="62" rx="2" transform="rotate(5 114 52)" fill="#C59B48" stroke="#2E4033" strokeWidth="1.8" />
          {/* Tray Base */}
          <rect x="76" y="104" width="168" height="62" rx="8" fill="#D4BC94" stroke="#2E4033" strokeWidth="2.5" />
          <line x1="142" y1="104" x2="142" y2="166" stroke="#2E4033" strokeWidth="2.2" />
          {/* Phone Stand Slot */}
          <rect x="160" y="84" width="66" height="44" rx="6" fill="#FBF8F3" stroke="#2E4033" strokeWidth="2" />
          <line x1="184" y1="96" x2="202" y2="96" stroke="#C59B48" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'teabox':
      return (
        <svg viewBox="0 0 320 220" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="320" height="220" rx="16" fill="#F4EDE2" />
          <circle cx="160" cy="115" r="74" fill="#E6D8C3" fillOpacity="0.6" />
          {/* Open Lid */}
          <path d="M88 94L112 52H208L232 94H88Z" fill="#DFBE7D" stroke="#2E4033" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Box Base */}
          <rect x="88" y="94" width="144" height="72" rx="6" fill="#C59B48" stroke="#2E4033" strokeWidth="2.5" />
          {/* Brass Clasp */}
          <rect x="150" y="88" width="20" height="14" rx="3" fill="#2E4033" />
          <circle cx="160" cy="95" r="2.5" fill="#DFBE7D" />
          {/* Tea Leaf Crest */}
          <path d="M160 120C170 120 175 130 160 142C145 130 150 120 160 120Z" fill="#2E4033" />
        </svg>
      );

    case 'speaker':
    default:
      return (
        <svg viewBox="0 0 320 220" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="320" height="220" rx="16" fill="#F4EDE2" />
          <circle cx="160" cy="112" r="74" fill="#E6D8C3" fillOpacity="0.6" />
          {/* Bamboo Cylinder */}
          <rect x="64" y="94" width="192" height="56" rx="28" fill="#D4BC94" stroke="#2E4033" strokeWidth="2.5" />
          {/* Hollow Acoustic Ends */}
          <ellipse cx="86" cy="122" rx="14" ry="24" fill="#2E4033" />
          <ellipse cx="234" cy="122" rx="14" ry="24" fill="#2E4033" />
          {/* Bamboo Node Rings */}
          <line x1="128" y1="94" x2="128" y2="150" stroke="#8C6523" strokeWidth="2.2" />
          <line x1="192" y1="94" x2="192" y2="150" stroke="#8C6523" strokeWidth="2.2" />
          {/* Docked Smartphone */}
          <rect x="142" y="56" width="36" height="52" rx="5" fill="#1F2922" stroke="#2E4033" strokeWidth="2" />
          <rect x="146" y="62" width="28" height="36" rx="2" fill="#3D5A45" />
          {/* Acoustic Sound Waves */}
          <path d="M50 106C42 114 42 130 50 138" stroke="#C59B48" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M270 106C278 114 278 130 270 138" stroke="#C59B48" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
  }
}
