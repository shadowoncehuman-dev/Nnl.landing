export default function Loading() {
  return (
    <div className="pt-[116px] pb-20 sm:pt-[132px]">
      <div className="container-page">
        <div className="h-3 w-28 animate-pulse rounded-full bg-ink/10" />
        <div className="mt-6 h-12 w-full max-w-xl animate-pulse rounded-xl bg-ink/10" />
        <div className="mt-3 h-12 w-2/3 max-w-md animate-pulse rounded-xl bg-ink/[0.07]" />
        <div className="mt-6 h-4 w-full max-w-lg animate-pulse rounded-full bg-ink/[0.06]" />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="h-56 animate-pulse rounded-2xl border border-ink/[0.06] bg-paper/60"
              style={{ animationDelay: `${index * 80}ms` }}
            />
          ))}
        </div>
      </div>
      <span className="sr-only" role="status">
        Loading page content
      </span>
    </div>
  );
}
