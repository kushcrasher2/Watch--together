export default function Loading() {
  return (
    <div className="px-4 py-16 sm:px-8">
      <div className="mx-auto max-w-6xl animate-pulse space-y-6">
        <div className="h-64 w-full rounded-xl bg-neutral-800" />
        <div className="flex gap-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-56 w-36 shrink-0 rounded-lg bg-neutral-800" />
          ))}
        </div>
      </div>
    </div>
  );
}