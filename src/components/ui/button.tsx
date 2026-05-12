import * as React from "react";
import { Slot, Slottable } from "@radix-ui/react-slot";
import { cva, cn } from "@/lib/utils";
import type { VariantProps } from "cva";

const buttonVariants = cva({
  base: [
    "relative inline-flex items-center justify-center gap-2",
    "whitespace-nowrap rounded-md font-medium text-sm",
    "transition-colors duration-150",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
    "disabled:pointer-events-none disabled:opacity-50",
    "active:scale-[0.98]",
  ],
  variants: {
    variant: {
      primary:
        "bg-[--color-accent] text-[--color-accent-foreground] hover:opacity-90",
      outline:
        "border border-[--color-border] bg-[--color-background] hover:bg-[--color-muted]",
      ghost: "hover:bg-[--color-muted]",
      destructive:
        "bg-[--color-error] text-[--color-error-foreground] hover:opacity-90",
    },
    size: {
      xs: "h-7 px-2.5 text-xs",
      sm: "h-8 px-3",
      md: "h-9 px-4",
      lg: "h-10 px-6",
    },
    square: {
      true: "px-0",
    },
  },
  compoundVariants: [
    { size: "xs", square: true, class: "w-7" },
    { size: "sm", square: true, class: "w-8" },
    { size: "md", square: true, class: "w-9" },
    { size: "lg", square: true, class: "w-10" },
  ],
  defaultVariants: {
    variant: "primary",
    size: "md",
  },
});

type ButtonProps = React.ComponentPropsWithRef<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
    isLoading?: boolean;
  };

function Button({
  className,
  variant,
  size,
  square,
  asChild,
  isLoading,
  children,
  disabled,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      className={cn(buttonVariants({ variant, size, square }), className)}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
        </span>
      ) : null}
      <Slottable>
        <span className={cn(isLoading && "invisible")}>{children}</span>
      </Slottable>
    </Comp>
  );
}

export { Button, buttonVariants };
export type { ButtonProps };
