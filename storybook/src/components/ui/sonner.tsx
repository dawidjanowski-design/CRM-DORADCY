import { CircleCheckIcon, InfoIcon, Loader2Icon, OctagonXIcon, TriangleAlertIcon } from "lucide-react"
import { Toaster as Sonner, type ToasterProps } from "sonner"

/* Toast MS DOS: ciemna pigułka na dole ekranu (`bg-primary`), ikona statusu w kolorze `-inverse`,
   akcja („Cofnij”) jako przycisk `primary-accent`. Jeden toast naraz, znika po 5 s. */
const Toaster = (props: ToasterProps) => (
  <Sonner
    position="bottom-center"
    visibleToasts={1}
    duration={5000}
    icons={{
      success: <CircleCheckIcon className="size-4 text-success-inverse" />,
      info: <InfoIcon className="size-4 text-primary-muted-foreground" />,
      warning: <TriangleAlertIcon className="size-4 text-warning" />,
      error: <OctagonXIcon className="size-4 text-destructive-inverse" />,
      loading: <Loader2Icon className="size-4 animate-spin text-primary-muted-foreground" />,
    }}
    toastOptions={{
      unstyled: true,
      classNames: {
        toast: "flex min-h-11 w-auto max-w-[calc(100vw-16px)] items-center gap-2.5 rounded-xl bg-primary py-1.5 pr-1.5 pl-3.5 text-[13px] leading-5 text-primary-foreground shadow-[0_8px_24px_-6px_rgba(0,0,0,.35)] has-[[data-button]]:pr-1.5 [&:not(:has([data-button]))]:pr-4",
        title: "font-normal",
        description: "text-primary-muted-foreground",
        // loader Sonnera ma position:absolute (środek rodzica): pudełko 16 px z relative trzyma go obok tekstu
        icon: "relative flex size-4 shrink-0 items-center justify-center",
        actionButton: "h-8 rounded-lg bg-primary-accent px-3 font-medium text-primary-foreground hover:bg-primary-accent-active",
      },
    }}
    {...props}
  />
)

export { Toaster }
