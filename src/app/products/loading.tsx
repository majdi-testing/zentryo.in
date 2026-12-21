export default function ProductsLoading() {
  return (
    <>
      <section className="bg-background border-b border-border py-6 lg:py-8">
        <div className="container-shell">
          <div className="border border-border bg-surface">
            <div className="px-5 py-3 border-b border-border bg-surface-alt">
              <div className="h-3 w-36 animate-pulse bg-surface-sunken" />
            </div>
            <div className="p-8 grid lg:grid-cols-12 gap-6">
              <div className="lg:col-span-8 space-y-4">
                <div className="h-3 w-28 animate-pulse bg-surface-sunken" />
                <div className="h-10 w-2/3 animate-pulse bg-surface-sunken" />
                <div className="h-4 w-full max-w-xl animate-pulse bg-surface-sunken" />
              </div>
              <div className="lg:col-span-4 flex flex-wrap gap-2 items-end">
                <div className="h-7 w-24 animate-pulse bg-surface-sunken" />
                <div className="h-7 w-24 animate-pulse bg-surface-sunken" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell">
        <div className="container-shell grid grid-cols-1 lg:grid-cols-[290px_minmax(0,1fr)] gap-6">
          <div className="border border-border bg-surface p-5 space-y-4">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="h-4 animate-pulse bg-surface-sunken" />
            ))}
          </div>
          <div className="space-y-4">
            <div className="border border-border bg-surface p-4 flex justify-between">
              <div className="h-5 w-32 animate-pulse bg-surface-sunken" />
              <div className="h-8 w-44 animate-pulse bg-surface-sunken" />
            </div>
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className="border border-border bg-surface">
                  <div className="aspect-[4/3] animate-pulse bg-surface-alt border-b border-border" />
                  <div className="p-5 space-y-3">
                    <div className="h-3 w-20 animate-pulse bg-surface-sunken" />
                    <div className="h-5 w-3/4 animate-pulse bg-surface-sunken" />
                    <div className="h-3 w-full animate-pulse bg-surface-sunken" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
