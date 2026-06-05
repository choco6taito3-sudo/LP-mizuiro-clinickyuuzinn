import clsx from "clsx";

type ClinicLogoProps = {
  size?: "sm" | "md" | "lg";
  variant?: "mark" | "initials";
  className?: string;
};

export function ClinicLogo({
  size = "sm",
  variant = "mark",
  className
}: ClinicLogoProps) {
  if (variant === "initials") {
    return (
      <div
        className={clsx(
          "grid shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-600 to-mint-500 font-black text-white shadow-soft",
          size === "sm" && "size-10 text-sm",
          size === "md" && "size-14 text-base",
          size === "lg" && "size-20 rounded-3xl text-xl",
          className
        )}
        aria-hidden="true"
      >
        MZ
      </div>
    );
  }

  return (
    <div
      className={clsx(
        "grid shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-600 to-mint-500 shadow-soft",
        size === "sm" && "size-10",
        size === "md" && "size-14",
        size === "lg" && "size-20 rounded-3xl",
        className
      )}
      aria-hidden="true"
    >
      <div
        className={clsx(
          "grid place-items-center rounded-xl bg-white/20",
          size === "sm" && "size-7",
          size === "md" && "size-10 rounded-2xl",
          size === "lg" && "size-14 rounded-2xl"
        )}
      >
        <div
          className={clsx(
            "relative rounded-md bg-white",
            size === "sm" && "size-4 rounded-[5px]",
            size === "md" && "size-6 rounded-lg",
            size === "lg" && "size-9 rounded-xl"
          )}
        >
          <div
            className={clsx(
              "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-500",
              size === "sm" && "h-2.5 w-1",
              size === "md" && "h-3.5 w-1.5",
              size === "lg" && "h-5 w-2"
            )}
          />
          <div
            className={clsx(
              "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-mint-500",
              size === "sm" && "h-1 w-2.5",
              size === "md" && "h-1.5 w-3.5",
              size === "lg" && "h-2 w-5"
            )}
          />
        </div>
      </div>
    </div>
  );
}

export function ClinicWordmark({
  subtitle,
  className
}: {
  subtitle?: string;
  className?: string;
}) {
  return (
    <div className={clsx("leading-tight", className)}>
      <div className="text-sm font-bold text-slate-900">みずいろクリニック</div>
      {subtitle ? (
        <div className="text-xs font-semibold text-slate-500">{subtitle}</div>
      ) : null}
    </div>
  );
}
