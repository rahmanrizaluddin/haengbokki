import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
        outline:
          "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        gochu:
          "bg-gochu text-cream font-display font-bold tracking-tight border-2 border-ink shadow-[var(--shadow-sticker)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-block)] active:translate-y-0 active:shadow-none transition-all",
        mustard:
          "bg-mustard text-ink font-display font-bold tracking-tight border-2 border-ink shadow-[var(--shadow-sticker)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-block)] active:translate-y-0 active:shadow-none transition-all",
        ink: "bg-ink text-cream font-display font-bold tracking-tight hover:bg-gochu transition-colors",
        cream:
          "bg-cream text-ink font-display font-bold tracking-tight border-2 border-ink hover:bg-mustard transition-colors",
        "outline-ink":
          "border-2 border-ink text-ink font-display font-bold tracking-tight hover:bg-ink hover:text-cream transition-colors",
        "outline-cream":
          "border-2 border-cream text-cream font-display font-bold tracking-tight hover:bg-cream hover:text-gochu transition-colors",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-10 rounded-md px-8",
        icon: "h-9 w-9",
        xl: "h-14 rounded-md px-7 text-base [&_svg]:size-5",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
