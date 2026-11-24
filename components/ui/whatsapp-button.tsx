import { buildWhatsAppLink } from "@/lib/whatsapp";
import { Button, type ButtonProps } from "./buttons";

/**
 * Reusable WhatsApp click to chat button.
 * Opens WhatsApp in a new tab with a prefilled message and the central number.
 */
export function WhatsAppButton({
  label = "Book a Consultation",
  message,
  variant = "primary",
  size = "md",
  className,
  withArrow = true,
}: {
  label?: string;
  message?: string;
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
  className?: string;
  withArrow?: boolean;
}) {
  return (
    <Button
      href={buildWhatsAppLink(message)}
      variant={variant}
      size={size}
      className={className}
      withArrow={withArrow}
      ariaLabel="Book a consultation on WhatsApp"
    >
      {label}
    </Button>
  );
}
