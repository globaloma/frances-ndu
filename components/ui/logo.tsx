import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/config";
import mark from "@/public/images/logo/mark.png";
import wordmark from "@/public/images/logo/wordmark.png";

/**
 * The client's gold logo, monogram and name side by side.
 * It is made for dark backgrounds, so always place it on navy.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name}, home`}
      className={cn("inline-flex items-center gap-3", className)}
    >
      <Image src={mark} alt="" priority sizes="52px" className="h-13 w-auto" />
      <Image src={wordmark} alt="" priority sizes="170px" className="h-auto w-[9.5rem] sm:w-[10.5rem]" />
    </Link>
  );
}
