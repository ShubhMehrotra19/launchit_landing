import { cn } from "@/lib/utils";

interface ShinyButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
}

export function ShinyButton({ children, className, ...props }: ShinyButtonProps) {
    return (
        <button
            className={cn("shiny-cta focus:outline-none cursor-pointer", className)}
            {...props}
        >
            <span>{children}</span>
        </button>
    );
}
