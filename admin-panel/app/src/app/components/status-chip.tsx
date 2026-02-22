import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "./ui/utils";

const statusChipVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full font-medium",
  {
    variants: {
      variant: {
        success: "bg-[#059669]/10 text-[#059669]",
        warning: "bg-[#D97706]/10 text-[#D97706]",
        error: "bg-[#DC2626]/10 text-[#DC2626]",
        blue: "bg-[#1A56DB]/10 text-[#1A56DB]",
        purple: "bg-[#7C3AED]/10 text-[#7C3AED]",
        teal: "bg-[#0D9488]/10 text-[#0D9488]",
        gray: "bg-[#94A3B8]/10 text-[#475569]",
      },
      size: {
        sm: "px-2 py-0.5 text-xs",
        md: "px-3 py-1 text-sm",
      },
    },
    defaultVariants: {
      variant: "gray",
      size: "sm",
    },
  }
);

interface StatusChipProps extends VariantProps<typeof statusChipVariants> {
  children: React.ReactNode;
  showDot?: boolean;
  className?: string;
}

export function StatusChip({
  children,
  variant,
  size,
  showDot = false,
  className,
}: StatusChipProps) {
  return (
    <span className={cn(statusChipVariants({ variant, size }), className)}>
      {showDot && (
        <span
          className={cn(
            "h-1.5 w-1.5 rounded-full",
            variant === "success" && "bg-[#059669]",
            variant === "warning" && "bg-[#D97706]",
            variant === "error" && "bg-[#DC2626]",
            variant === "blue" && "bg-[#1A56DB]",
            variant === "purple" && "bg-[#7C3AED]",
            variant === "teal" && "bg-[#0D9488]",
            variant === "gray" && "bg-[#475569]"
          )}
        />
      )}
      {children}
    </span>
  );
}
