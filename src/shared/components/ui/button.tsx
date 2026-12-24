import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import type { ComponentProps } from "react";

const buttonVariants = cva(
  "inline-flex h-9 shrink-0 cursor-pointer items-center justify-center rounded-[0.625rem] px-3.5 text-sm font-medium whitespace-nowrap outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground disabled:cursor-progress pointer-coarse:h-11",
  {
    variants: {
      variant: {
        default: "keycap keycap-dark",
        // * the after layer keeps the touch area large around the small text
        link: "relative h-auto rounded-xs px-0 font-normal text-muted-foreground underline decoration-1 underline-offset-4 transition-colors after:absolute after:-inset-x-2 after:-inset-y-3 hover:text-foreground pointer-coarse:h-auto",
        ghost:
          "text-muted-foreground transition-colors hover:bg-foreground/5 hover:text-foreground",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

type ButtonProps = ComponentProps<"button"> &
  VariantProps<typeof buttonVariants>;

export function Button({
  className,
  variant,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant }), className)}
      {...props}
    />
  );
}
