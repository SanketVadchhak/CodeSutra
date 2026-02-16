import React from 'react';

interface LogoProps {
    className?: string;
}

export const Logo: React.FC<LogoProps> = ({ className = "w-10 h-10" }) => {
    return (
        <div className={`relative flex items-center justify-center ${className}`}>
            <svg
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full drop-shadow-[0_0_8px_rgba(6,182,212,0.5)]"
            >
                <defs>
                    <linearGradient id="logoGradient" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#22d3ee" /> {/* Cyan 400 */}
                        <stop offset="1" stopColor="#d946ef" /> {/* Fuchsia 500 */}
                    </linearGradient>
                </defs>

                {/* The "Sutra" (Thread) - A vertical infinity/flow line representing continuity */}
                <path
                    d="M12 2V5 M12 19V22"
                    stroke="url(#logoGradient)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    opacity="0.6"
                />
                <circle cx="12" cy="12" r="2" fill="url(#logoGradient)" className="animate-pulse" />

                {/* The "Code" (Brackets) stylized as an opening Lotus Flower */}
                {/* Left Petal / Opening Bracket */}
                <path
                    d="M7 6C7 6 3 10 3 12C3 14 7 18 7 18"
                    stroke="url(#logoGradient)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    d="M9 8C9 8 6.5 10.5 6.5 12C6.5 13.5 9 16 9 16"
                    stroke="url(#logoGradient)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity="0.8"
                />

                {/* Right Petal / Closing Bracket */}
                <path
                    d="M17 6C17 6 21 10 21 12C21 14 17 18 17 18"
                    stroke="url(#logoGradient)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    d="M15 8C15 8 17.5 10.5 17.5 12C17.5 13.5 15 16 15 16"
                    stroke="url(#logoGradient)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity="0.8"
                />
            </svg>
        </div>
    );
};
