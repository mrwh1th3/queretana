import { park } from "@/content/park";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-outline-variant/40 bg-surface-container-low">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-margin-page py-10 text-sm text-on-surface-variant lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="font-semibold text-primary">{park.name}</p>
          <p className="text-on-surface-variant/80">
            {park.location.delegation}, {park.location.city},{" "}
            {park.location.state}
          </p>
        </div>
        <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-on-surface-variant/80">
          {park.admission} · {park.hours.label}
        </p>
      </div>
    </footer>
  );
}
