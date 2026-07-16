import { Cpu, CircuitBoard, HardDrive, Server, MemoryStick, Network, Microchip, MonitorCog, Database, Layers, Activity, Workflow } from "lucide-react";

export default function Standard() {
  const partners = [
    { name: "Vendi Luxe", Icon: Cpu },
    { name: "Silk Thread", Icon: CircuitBoard },
    { name: "Urban Weave", Icon: HardDrive },
    { name: "Moda Core", Icon: Server },
    { name: "Pure Fiber", Icon: MemoryStick },
    { name: "Trend Mesh", Icon: Network },
    { name: "Style Chip", Icon: Microchip },
    { name: "Vogue Cog", Icon: MonitorCog },
    { name: "Elite Data", Icon: Database },
    { name: "Layered", Icon: Layers },
    { name: "Active Fit", Icon: Activity },
    { name: "Flux Wear", Icon: Workflow },
  ];

  return (
    <section data-section-id="19882"
      id="the-vendi-standard"
      className="bg-background text-foreground border-t border-[var(--border)] py-16 md:py-20"
    >
      <div className="mx-auto w-full max-w-340 px-5 md:px-8">
        {}
        <div className="flex justify-center">
          <span
            className="font-sans text-[0.6875rem] font-medium uppercase text-[var(--muted-foreground)]"
            style={{ letterSpacing: "0.22em" }}
          >
            Featured in global style
          </span>
        </div>

        {}
        <div className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 border-l border-t border-[var(--border)]">
          {partners.map((partner, i) => {
            const Icon = partner.Icon;
            return (
              <div
                data-index={i}
                key={partner.name}
                className="group relative flex h-24 items-center justify-center border-r border-b border-[var(--border)] transition-colors duration-200 hover:border-[var(--primary)]/40"
              >
                <Icon
                  strokeWidth={1}
                  className="h-7 w-7 text-[var(--muted-foreground)]/60 transition-colors duration-200 group-hover:text-[var(--primary)]"
                  aria-hidden="true"
                />
                <span className="sr-only">{partner.name}</span>
              </div>
            );
          })}
        </div>

        {}
        <div className="mt-8 flex md:justify-end">
          <p
            className="font-sans text-[0.8125rem] text-[var(--muted-foreground)]"
            style={{ letterSpacing: "0.01em" }}
          >
            <span className="tabular-nums">{"Global: 12,500"}</span>
            <span className="mx-2 text-[var(--muted-foreground)]/60">·</span>
            <span className="tabular-nums">curated items</span>
            <span className="mx-2 text-[var(--muted-foreground)]/60">·</span>
            <span className="tabular-nums text-[var(--primary)] text-lg md:text-xl font-semibold">
              2.8M
            </span>{" "}
            <span className="tabular-nums">happy shoppers</span>
          </p>
        </div>
      </div>
    </section>
  );
}