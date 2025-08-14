interface IconProps {
  className?: string;
  size?: number;
}

export function ShieldIcon({ className = "", size = 24 }: IconProps) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M12 2L4 6V11C4 16.55 7.84 21.74 12 23C16.16 21.74 20 16.55 20 11V6L12 2Z" 
        fill="currentColor"
      />
      <path 
        d="M9 11L11 13L15 9" 
        stroke="white" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MapIcon({ className = "", size = 24 }: IconProps) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M9 2L15 6L21 4V18L15 20L9 16L3 18V4L9 2Z" 
        fill="currentColor" 
        opacity="0.8"
      />
      <path 
        d="M9 2V16M15 6V20" 
        stroke="white" 
        strokeWidth="2" 
        strokeLinecap="round"
      />
      <circle cx="12" cy="8" r="2" fill="white" />
    </svg>
  );
}

export function ReportIcon({ className = "", size = 24 }: IconProps) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="12" cy="12" r="10" fill="currentColor" />
      <path d="M12 8V12L14 14" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="6" r="1" fill="white" />
    </svg>
  );
}

export function WantedIcon({ className = "", size = 24 }: IconProps) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M20 21V19C20 17.9 19.1 17 18 17H6C4.9 17 4 17.9 4 19V21" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      <circle cx="12" cy="11" r="4" stroke="currentColor" strokeWidth="2" />
      <circle cx="18" cy="8" r="3" fill="currentColor" />
      <path d="M16.5 6.5L19.5 9.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function DangerIcon({ className = "", size = 24 }: IconProps) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M12 2L22 20H2L12 2Z" 
        fill="currentColor"
      />
      <path 
        d="M12 9V13" 
        stroke="white" 
        strokeWidth="2" 
        strokeLinecap="round"
      />
      <circle cx="12" cy="17" r="1" fill="white" />
    </svg>
  );
}

export function TrafficIcon({ className = "", size = 24 }: IconProps) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="9" y="3" width="6" height="18" rx="3" fill="currentColor" />
      <circle cx="12" cy="7" r="1.5" fill="#ff4444" />
      <circle cx="12" cy="12" r="1.5" fill="#ffaa00" />
      <circle cx="12" cy="17" r="1.5" fill="#44ff44" />
      <path d="M6 21H18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function CommunityIcon({ className = "", size = 24 }: IconProps) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M17 21V19C17 17.9 16.1 17 15 17H9C7.9 17 7 17.9 7 19V21" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      <circle cx="12" cy="11" r="4" stroke="currentColor" strokeWidth="2" />
      <path 
        d="M1 21V19C1 18.5 1.2 18 1.5 17.5" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round"
      />
      <path 
        d="M23 21V19C23 18.5 22.8 18 22.5 17.5" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round"
      />
      <circle cx="5" cy="8" r="2" stroke="currentColor" strokeWidth="2" />
      <circle cx="19" cy="8" r="2" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function AdminIcon({ className = "", size = 24 }: IconProps) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M14.7 6.3C15.1 5.9 15.1 5.3 14.7 4.9C14.3 4.5 13.7 4.5 13.3 4.9L12 6.2L10.7 4.9C10.3 4.5 9.7 4.5 9.3 4.9C8.9 5.3 8.9 5.9 9.3 6.3L10.6 7.6L9.3 8.9C8.9 9.3 8.9 9.9 9.3 10.3C9.7 10.7 10.3 10.7 10.7 10.3L12 9L13.3 10.3C13.7 10.7 14.3 10.7 14.7 10.3C15.1 9.9 15.1 9.3 14.7 8.9L13.4 7.6L14.7 6.3Z" 
        fill="currentColor"
      />
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" fill="none" />
      <path 
        d="M22 16L18 20L16 18" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function RiskLowIcon({ className = "", size = 16 }: IconProps) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 16 16" 
      fill="none" 
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="8" cy="8" r="7" fill="#22c55e" />
      <path d="M5 8L7 10L11 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function RiskMediumIcon({ className = "", size = 16 }: IconProps) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 16 16" 
      fill="none" 
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M8 1L15 14H1L8 1Z" fill="#f59e0b" />
      <path d="M8 5V9" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="8" cy="12" r="0.8" fill="white" />
    </svg>
  );
}

export function RiskHighIcon({ className = "", size = 16 }: IconProps) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 16 16" 
      fill="none" 
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="8" cy="8" r="7" fill="#ef4444" />
      <path d="M8 4V8" stroke="white" strokeWidth="2" strokeLinecap="round" />
      <circle cx="8" cy="11" r="1" fill="white" />
    </svg>
  );
}