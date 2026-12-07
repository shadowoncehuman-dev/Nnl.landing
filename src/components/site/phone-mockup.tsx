import { BarChart3, BookOpen, Home, User, Wifi, BatteryFull, Signal } from "lucide-react";

import { cn } from "@/lib/utils";

export function PhoneMockup({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative w-[280px] rounded-[42px] border border-paper/15 bg-[#050c18] p-2.5 shadow-[0_50px_100px_-40px_rgba(0,0,0,0.8)] sm:w-[310px]",
        className,
      )}
      aria-hidden="true"
    >
      <div className="absolute top-1/2 -left-[3px] h-16 w-[3px] -translate-y-1/2 rounded-l bg-paper/20" />
      <div className="absolute top-24 -right-[3px] h-10 w-[3px] rounded-r bg-paper/20" />

      <div className="relative overflow-hidden rounded-[34px] bg-sand">
        <div className="absolute top-2 left-1/2 z-20 h-6 w-24 -translate-x-1/2 rounded-full bg-[#050c18]" />

        <div className="flex items-center justify-between px-6 pt-3 pb-1 text-[9px] font-medium text-ink">
          <span>9:41</span>
          <div className="flex items-center gap-1">
            <Signal className="size-2.5" />
            <Wifi className="size-2.5" />
            <BatteryFull className="size-3" />
          </div>
        </div>

        <div className="px-4 pt-4 pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="grid size-7 place-items-center rounded-lg bg-ink">
                <svg viewBox="0 0 24 24" fill="none" className="size-4">
                  <path
                    d="M6.5 18V6l11 12V6"
                    stroke="#f6f4ee"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="17.5" cy="6" r="2.2" fill="#0fa98c" />
                </svg>
              </span>
              <div>
                <p className="text-[9px] text-mutedink">Good evening</p>
                <p className="font-display text-[11px] font-semibold text-ink">
                  Ready to study?
                </p>
              </div>
            </div>
            <span className="rounded-full bg-teal-soft px-2 py-1 font-mono text-[7px] font-medium tracking-wider text-teal-deep uppercase">
              12 day streak
            </span>
          </div>

          <div className="mt-3.5 rounded-2xl bg-ink p-3.5 text-paper">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-mono text-[7px] tracking-[0.18em] text-paper/50 uppercase">
                  Weekly goal
                </p>
                <p className="mt-1 font-display text-[15px] font-semibold">
                  5 of 7 sessions
                </p>
              </div>
              <div className="relative grid size-11 place-items-center">
                <svg viewBox="0 0 44 44" className="absolute inset-0 -rotate-90">
                  <circle cx="22" cy="22" r="18" fill="none" stroke="rgba(246,244,238,0.15)" strokeWidth="4" />
                  <circle
                    cx="22"
                    cy="22"
                    r="18"
                    fill="none"
                    stroke="#0fa98c"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray="113"
                    strokeDashoffset="34"
                  />
                </svg>
                <span className="text-[10px] font-semibold">70%</span>
              </div>
            </div>
            <div className="mt-3 flex gap-1">
              {[1, 1, 1, 1, 1, 0, 0].map((done, index) => (
                <span
                  key={index}
                  className={cn(
                    "h-1 flex-1 rounded-full",
                    done ? "bg-teal" : "bg-paper/15",
                  )}
                />
              ))}
            </div>
          </div>

          <p className="mt-3.5 mb-2 font-display text-[10px] font-semibold text-ink">
            Continue learning
          </p>
          <div className="rounded-xl border border-ink/8 bg-paper p-2.5 shadow-sm">
            <div className="flex items-center gap-2.5">
              <span className="grid size-8 place-items-center rounded-lg bg-royal/10 text-royal">
                <BookOpen className="size-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[9.5px] font-medium text-ink">
                  Medical-Surgical Nursing
                </p>
                <p className="text-[8px] text-mutedink">Lesson 18 · Wound care</p>
              </div>
              <span className="text-[8px] font-medium text-teal-deep">62%</span>
            </div>
            <div className="mt-2 h-1 overflow-hidden rounded-full bg-ink/8">
              <div className="h-full w-[62%] rounded-full bg-teal" />
            </div>
          </div>

          <div className="mt-2 grid grid-cols-2 gap-2">
            <div className="rounded-xl border border-ink/8 bg-paper p-2.5">
              <p className="font-mono text-[6.5px] tracking-[0.16em] text-mutedink uppercase">
                Accuracy
              </p>
              <p className="mt-0.5 font-display text-[13px] font-semibold text-ink">78%</p>
              <div className="mt-1 flex items-end gap-[3px]">
                {[40, 55, 48, 70, 64, 82, 76].map((height, index) => (
                  <span
                    key={index}
                    className="w-full rounded-sm bg-royal/25 last:bg-teal"
                    style={{ height: `${height / 6}px` }}
                  />
                ))}
              </div>
            </div>
            <div className="rounded-xl border border-ink/8 bg-paper p-2.5">
              <p className="font-mono text-[6.5px] tracking-[0.16em] text-mutedink uppercase">
                Next test
              </p>
              <p className="mt-0.5 font-display text-[13px] font-semibold text-ink">NORCET</p>
              <p className="mt-1 text-[7.5px] text-mutedink">Mock 04 · 120 min</p>
            </div>
          </div>
        </div>

        <div className="mt-1 flex items-center justify-around border-t border-ink/8 bg-paper/80 px-3 pt-2 pb-4 text-[7px] text-mutedink">
          {[
            { icon: Home, label: "Home", active: true },
            { icon: BookOpen, label: "Courses", active: false },
            { icon: BarChart3, label: "Tests", active: false },
            { icon: User, label: "Profile", active: false },
          ].map(({ icon: Icon, label, active }) => (
            <span
              key={label}
              className={cn(
                "flex flex-col items-center gap-0.5",
                active && "text-ink",
              )}
            >
              <Icon className="size-3.5" />
              {label}
            </span>
          ))}
        </div>

        <div className="absolute bottom-2 left-1/2 h-1 w-24 -translate-x-1/2 rounded-full bg-ink/20" />
      </div>
    </div>
  );
}
