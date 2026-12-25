import type { Photo as PhotoData } from "@/data/images";
import { Photo } from "./photo";
import { cn } from "@/lib/utils";

const tones = {
  navy: "bg-navy text-white",
  navyLight: "bg-navy-light text-white",
  mist: "bg-mist text-ink",
};

/** Opening section for internal pages: a colour field beside a full height photo. */
export function PageHero({
  title,
  lead,
  photo,
  tone = "navy",
  children,
}: {
  title: string;
  lead: string;
  photo: PhotoData;
  tone?: keyof typeof tones;
  children?: React.ReactNode;
}) {
  return (
    <section className={cn("grid lg:min-h-[36rem] lg:grid-cols-2", tones[tone])}>
      <div className="flex flex-col justify-center px-5 py-14 sm:px-8 sm:py-20 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-14">
        <h1 className="title-xl lg:text-[clamp(2.6rem,4.3vw,4.2rem)]">{title}</h1>
        <p className="mt-6 max-w-xl text-lg opacity-90">{lead}</p>
        {children && <div className="mt-9">{children}</div>}
      </div>
      <Photo
        photo={photo}
        priority
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="petal min-h-80 sm:min-h-[28rem]"
      />
    </section>
  );
}
