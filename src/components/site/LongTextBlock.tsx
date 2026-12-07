import type { ReactNode } from "react";

interface LongTextBlockProps {
  title?: string;
  paragraphs: string[];
  width?: "full" | "two-thirds" | "half-split";
  aside?: ReactNode;
  surface?: "paper" | "white";
}

export function LongTextBlock({
  title,
  paragraphs,
  width = "two-thirds",
  aside,
}: LongTextBlockProps) {
  return (
    <section className="border-b border-[#001E64]/14 bg-transparent py-14 sm:py-20">
      <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
        {width === "half-split" ? (
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="min-w-0">
              {title && <h2 className="gl-display-md text-[#001E64]">{title}</h2>}
              <div className={`${title ? "mt-6" : ""} max-w-[68ch] space-y-5`}>
                {paragraphs.map((text, idx) => (
                  <p key={idx} className="text-base leading-8 text-[#3E4C63] sm:text-lg">
                    {text}
                  </p>
                ))}
              </div>
            </div>
            <div className="min-w-0">{aside}</div>
          </div>
        ) : (
          <div className={width === "two-thirds" ? "mx-auto max-w-[74ch]" : "max-w-none"}>
            {title && <h2 className="gl-display-md text-[#001E64]">{title}</h2>}
            <div className={`${title ? "mt-6" : ""} max-w-[72ch] space-y-5`}>
              {paragraphs.map((text, idx) => (
                <p key={idx} className="text-base leading-8 text-[#3E4C63] sm:text-lg">
                  {text}
                </p>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
