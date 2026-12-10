import * as React from "react"
import { cn } from "@/lib/utils"

/* Oznaczenie klawisza: ⌘K, Enter, Esc, Del. 20 px, promień 5, tło `secondary`.
   Na ciemnym tle (toast, tooltip) wariant `inverse`. */
function Kbd({ className, inverse, ...props }: React.ComponentProps<"kbd"> & { inverse?: boolean }) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "inline-flex h-5 min-w-5 items-center justify-center gap-0.5 rounded-[5px] px-1.5 font-sans text-[11px] font-medium tabular-nums select-none",
        inverse ? "bg-primary-accent text-primary-muted-foreground" : "bg-secondary text-tertiary-foreground shadow-[inset_0_-1px_0_rgba(0,0,0,.06)]",
        className
      )}
      {...props}
    />
  )
}

function KbdGroup({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="kbd-group" className={cn("inline-flex items-center gap-1", className)} {...props} />
}

export { Kbd, KbdGroup }
