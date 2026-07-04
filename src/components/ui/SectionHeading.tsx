type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  copy?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  copy,
  align = "center",
}: SectionHeadingProps) {
  return (
    <div
      className={`mx-auto mb-10 max-w-3xl ${
        align === "center" ? "text-center" : "text-left"
      }`}
    >
      <p className="mb-3 text-sm font-bold uppercase tracking-[0.28em] text-[#39FF14]">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-black tracking-normal text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {copy ? (
        <p className="mt-4 text-base leading-7 text-zinc-400 sm:text-lg">{copy}</p>
      ) : null}
    </div>
  );
}
