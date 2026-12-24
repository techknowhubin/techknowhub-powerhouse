import { Check, Clock, Handshake, Info, Plus, ShieldCheck, X } from "lucide-react";
import { useState } from "react";
import { Modal } from "@/components/ui/modal";
import type { MarketplaceCategory, SolutionOffering } from "@/data/marketplace-solutions";

export type ConfiguredRequirement = {
  uid: string;
  offering: SolutionOffering;
  categoryName: string;
  options: Record<string, string>;
};

export function formatPriceLabel(offering: SolutionOffering) {
  if (offering.price === null) {
    return "Custom pricing — Request a Quote";
  }
  const unit = offering.priceUnit ? ` / ${offering.priceUnit}` : "";
  return `Starting from ₹${offering.price.toLocaleString("en-IN")}${unit}`;
}

export function SolutionDetailModal({
  offering,
  category,
  related,
  onClose,
  onAddToCart,
  onSelectRelated,
}: {
  offering: SolutionOffering;
  category: MarketplaceCategory;
  related: SolutionOffering[];
  onClose: () => void;
  onAddToCart: (item: ConfiguredRequirement, openDrawer?: boolean) => void;
  onSelectRelated: (next: SolutionOffering) => void;
}) {
  const Icon = category.icon;
  const [options, setOptions] = useState<Record<string, string>>(() =>
    Object.fromEntries(category.configFields.map((f) => [f.label, f.defaultValue])),
  );

  const buildItem = (): ConfiguredRequirement => ({
    uid: `${offering.id}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    offering,
    categoryName: category.name,
    options,
  });

  const isInHouse = offering.provider === "In-house Team";

  return (
    <Modal onClose={onClose} size="xl" ariaLabel={offering.name}>
      <div className="grid gap-0 md:grid-cols-[0.95fr_1.45fr]">
        {/* Left summary column */}
        <div className={`relative flex flex-col justify-between p-7 sm:p-8 ${category.tint} md:rounded-l-3xl`}>
          <div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-3 top-3 rounded-full bg-black/30 p-1.5 text-white backdrop-blur hover:bg-black/50 md:hidden"
            >
              <X className="h-4 w-4" />
            </button>
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-background/85 shadow-card">
              <Icon className="h-6 w-6 text-primary" />
            </span>
            <div className="label-mono mt-5 opacity-75">{category.name}</div>
            <h2 className="mt-1.5 font-display text-2xl font-semibold leading-tight sm:text-3xl">
              {offering.name}
            </h2>
            <p className="mt-3 text-sm opacity-85">{offering.description}</p>

            <div className="mt-5 rounded-2xl bg-background/80 p-4 backdrop-blur">
              <div className="label-mono opacity-70">Pricing</div>
              <div className="mt-1 font-display text-lg font-semibold text-foreground">
                {formatPriceLabel(offering)}
              </div>
              {offering.moq && (
                <div className="mt-1.5 text-xs font-medium text-muted-foreground">{offering.moq}</div>
              )}
              {offering.timeline && (
                <div className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Clock className="h-3.5 w-3.5 text-primary" /> Typical timeline: {offering.timeline}
                </div>
              )}
            </div>

            {offering.separateCostNote && (
              <div className="mt-3 flex items-start gap-2 rounded-2xl bg-background/70 p-3 text-xs text-foreground/85">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                <span>{offering.separateCostNote}</span>
              </div>
            )}
          </div>

          {offering.provider && (
            <div className="mt-5">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wide ${
                  isInHouse ? "bg-background/85 text-primary" : "bg-background/85 text-foreground"
                }`}
              >
                {isInHouse ? <ShieldCheck className="h-3.5 w-3.5" /> : <Handshake className="h-3.5 w-3.5" />}
                {offering.provider}
              </span>
            </div>
          )}
        </div>

        {/* Right details & configurator */}
        <div className="relative max-h-[85vh] overflow-y-auto p-6 sm:p-8">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 hidden rounded-full border border-border bg-surface p-1.5 text-muted-foreground hover:text-foreground md:inline-flex"
          >
            <X className="h-4 w-4" />
          </button>

          <div>
            <div className="label-mono text-primary">Key inclusions</div>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {offering.inclusions.map((inc) => (
                <li key={inc} className="flex items-start gap-2 text-xs text-foreground/90 sm:text-sm">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>{inc}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Category-specific configuration */}
          {category.configFields.length > 0 && (
            <div className="mt-6 border-t border-border pt-5">
              <div className="label-mono text-primary">Configure your requirement</div>
              <p className="mt-1 text-xs text-muted-foreground">
                Select options specific to {category.name} before adding to your enquiry.
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {category.configFields.map((field) => (
                  <div key={field.id}>
                    <label className="mb-1 block text-xs font-medium text-foreground">
                      {field.label}
                    </label>
                    <select
                      value={options[field.label] ?? field.defaultValue}
                      onChange={(e) =>
                        setOptions((prev) => ({ ...prev, [field.label]: e.target.value }))
                      }
                      className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-xs font-medium text-foreground outline-none focus:border-primary"
                    >
                      {field.options.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6 flex flex-wrap gap-3 border-t border-border pt-5">
            <button
              type="button"
              onClick={() => {
                onAddToCart(buildItem(), false);
                onClose();
              }}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
            >
              <Plus className="h-4 w-4 text-primary" /> Add to Enquiry Builder
            </button>
            <button
              type="button"
              onClick={() => {
                onAddToCart(buildItem(), true);
                onClose();
              }}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-electric px-5 py-2.5 text-sm font-semibold text-white shadow-glow-soft transition-transform hover:scale-[1.01]"
            >
              Get a Quote Now
            </button>
          </div>

          {related.length > 0 && (
            <div className="mt-6 border-t border-border pt-5">
              <div className="label-mono text-muted-foreground">More in {category.name}</div>
              <div className="mt-3 flex flex-wrap gap-2">
                {related.map((rel) => (
                  <button
                    key={rel.id}
                    type="button"
                    onClick={() => onSelectRelated(rel)}
                    className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-accent"
                  >
                    {rel.name}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
}
