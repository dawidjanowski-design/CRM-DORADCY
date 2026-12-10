import { Loader2Icon } from "lucide-react"
import { cn } from "@/lib/utils"

/* Spinner: kręcąca się ikona w kolorze tekstu. W przycisku zastępuje ikonę, a przycisk dostaje `disabled`
   i zmienia etykietę („Zapisuję…”), żeby nie zmieniał szerokości skokowo. Przy prefers-reduced-motion zwalnia. */
function Spinner({ className, ...props }: React.ComponentProps<"svg">) {
  return <Loader2Icon role="status" aria-label="Ładowanie" className={cn("size-3.5 animate-spin motion-reduce:[animation-duration:2.4s]", className)} {...props} />
}

export { Spinner }
