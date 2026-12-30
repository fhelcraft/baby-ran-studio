import { Toaster as Sonner, type ToasterProps } from "sonner";

/** Toasts, styled for the Studio's single dark theme. */
const Toaster = (props: ToasterProps) => (
  <Sonner
    theme="dark"
    position="bottom-right"
    toastOptions={{ style: { background: "var(--popover)", color: "var(--popover-foreground)", border: "1px solid var(--border)", fontFamily: "var(--font-sans)" } }}
    {...props}
  />
);

export { Toaster };
