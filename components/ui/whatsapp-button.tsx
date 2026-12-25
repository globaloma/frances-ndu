import { buildWhatsAppLink } from "@/lib/whatsapp";
import { Button, type ButtonProps } from "./buttons";

/** Opens WhatsApp in a new tab with a prefilled message and the central number. */
export function WhatsAppButton({
  label = "Book a consultation",
  message,
  ...props
}: Pick<ButtonProps, "variant" | "size" | "className"> & {
  label?: string;
  message?: string;
}) {
  return (
    <Button href={buildWhatsAppLink(message)} ariaLabel={`${label} on WhatsApp`} {...props}>
      {label}
    </Button>
  );
}
