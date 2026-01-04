import { cn } from "@/lib/utils";

interface BeamProps {
    className?: string;
}

export function Beam({ className }: BeamProps) {
    return (
        <div className={cn("absolute inset-0 pointer-events-none", className)}>
            <svg className="w-full h-full" viewBox="0 0 6 192" fill="none">
                <path
                    d="M3 0V192"
                    stroke="url(#header-beam)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    className="beam-line animate-beam opacity-70"
                />
                <defs>
                    <linearGradient id="header-beam" x1="0" y1="0" x2="0" y2="192" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#60A5FA" stopOpacity="0" />
                        <stop offset="0.5" stopColor="#60A5FA" />
                        <stop offset="1" stopColor="#60A5FA" stopOpacity="0" />
                    </linearGradient>
                </defs>
            </svg>
        </div>
    );
}
