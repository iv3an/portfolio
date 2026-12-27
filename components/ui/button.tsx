import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

// Render navigation as a link so native keyboard and open-in-tab actions work.
type Props = (
  | ({ href: string } & ComponentProps<"a">)
  | ({ href?: never } & ComponentProps<"button">)
) & { variant?: "outline" | "default" };
export function Button({ variant = "default", className, ...props }: Props) {
  const classes = cn(
    "inline-flex items-center justify-center size-11 rounded-lg",
    variant === "outline"
      ? "border border-slate-300 bg-white shadow-sm"
      : "bg-black text-white",
    className,
  );
  if (typeof props.href === "string")
    return <a className={classes} {...props} />;
  return (
    <button
      type="button"
      className={classes}
      {...(props as ComponentProps<"button">)}
    />
  );
}
