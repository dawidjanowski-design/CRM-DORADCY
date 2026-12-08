import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Slot } from "radix-ui"

/* Plakietka MS DOS: statusy i tagi z tokenów. Tło `-muted` zawsze z tekstem `-muted-foreground`
   (kontrast ≥ 5.5:1), kropka w kolorze `-accent` albo w kolorze statusu. */
const badgeVariants = cva(
  "inline-flex h-[22px] w-fit shrink-0 items-center justify-center gap-1.5 overflow-hidden rounded-md border border-transparent px-2 text-xs font-medium whitespace-nowrap transition-[color,box-shadow] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&>svg]:pointer-events-none [&>svg]:size-3",
  {
    variants: {
      variant: {
        default: "bg-secondary text-secondary-foreground [&_[data-dot]]:bg-subtle-foreground",
        outline: "border-border bg-card text-foreground [&_[data-dot]]:bg-subtle-foreground",
        success: "bg-success-muted text-success-muted-foreground [&_[data-dot]]:bg-success",
        warning: "bg-warning-muted text-warning-muted-foreground [&_[data-dot]]:bg-warning",
        info: "bg-info-muted text-info-muted-foreground [&_[data-dot]]:bg-info",
        destructive: "bg-destructive-muted text-destructive-muted-foreground [&_[data-dot]]:bg-destructive",
        blue: "bg-tag-blue text-tag-blue-foreground [&_[data-dot]]:bg-tag-blue-accent",
        green: "bg-tag-green text-tag-green-foreground [&_[data-dot]]:bg-tag-green-accent",
        amber: "bg-tag-amber text-tag-amber-foreground [&_[data-dot]]:bg-tag-amber-accent",
        red: "bg-tag-red text-tag-red-foreground [&_[data-dot]]:bg-tag-red-accent",
        violet: "bg-tag-violet text-tag-violet-foreground [&_[data-dot]]:bg-tag-violet-accent",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant = "default",
  dot = false,
  asChild = false,
  children,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean; dot?: boolean }) {
  const Comp = asChild ? Slot.Root : "span"

  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    >
      {dot && <span data-dot aria-hidden="true" className="size-1.5 shrink-0 rounded-full" />}
      {children}
    </Comp>
  )
}

export { Badge, badgeVariants }
