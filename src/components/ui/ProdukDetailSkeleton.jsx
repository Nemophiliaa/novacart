const ProdukDetailSkeleton = () => {
  return (
    <div className="w-[90%] max-w-7xl mx-auto py-10 lg:py-20 animate-pulse">

      {/* Back button skeleton */}
      <div className="mb-10">
        <div className="inline-flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-slate-200"></div>
          <div className="w-36 h-4 rounded-full bg-slate-200"></div>
        </div>
      </div>

      {/* Main layout */}
      <div className="flex flex-col gap-10 lg:flex-row lg:gap-16">

        {/* ── Left: Image skeleton ── */}
        <div className="lg:w-[45%] shrink-0">
          {/* Main image */}
          <div className="rounded-3xl bg-slate-200 aspect-square w-full"></div>

          {/* Thumbnails */}
          <div className="mt-4 flex gap-3">
            {[1, 2, 3].map(n => (
              <div key={n} className="w-20 aspect-square rounded-xl bg-slate-200"></div>
            ))}
          </div>
        </div>

        {/* ── Right: Detail skeleton ── */}
        <div className="flex-1 flex flex-col justify-center">

          {/* Rating & Stock */}
          <div className="flex items-center gap-4 mb-4">
            <div className="w-32 h-4 rounded-full bg-slate-200"></div>
            <div className="w-px h-4 bg-slate-200"></div>
            <div className="w-24 h-4 rounded-full bg-slate-200"></div>
          </div>

          {/* Product Name */}
          <div className="space-y-3 mb-4">
            <div className="w-4/5 h-8 rounded-xl bg-slate-200"></div>
            <div className="w-3/5 h-8 rounded-xl bg-slate-200"></div>
          </div>

          {/* Price */}
          <div className="w-40 h-9 rounded-xl bg-slate-200 mb-6"></div>

          {/* Divider */}
          <div className="w-full h-px bg-slate-100 mb-6"></div>

          {/* Tabs */}
          <div className="mb-6">
            <div className="flex gap-1 mb-4 bg-slate-100 p-1 rounded-xl w-fit">
              <div className="w-24 h-8 rounded-lg bg-slate-200"></div>
              <div className="w-28 h-8 rounded-lg bg-slate-200"></div>
            </div>
            {/* Description lines */}
            <div className="space-y-2 min-h-20">
              <div className="w-full h-3.5 rounded-full bg-slate-200"></div>
              <div className="w-[90%] h-3.5 rounded-full bg-slate-200"></div>
              <div className="w-4/5 h-3.5 rounded-full bg-slate-200"></div>
              <div className="w-2/3 h-3.5 rounded-full bg-slate-200"></div>
            </div>
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-slate-100 mb-6"></div>

          {/* Count */}
          <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-4 rounded-full bg-slate-200"></div>
            <div className="w-32 h-10 rounded-full bg-slate-200"></div>
            <div className="w-16 h-3 rounded-full bg-slate-200"></div>
          </div>

          {/* Buttons */}
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="flex-1 h-14 rounded-2xl bg-slate-200"></div>
            <div className="flex-1 h-14 rounded-2xl bg-slate-200"></div>
          </div>

          {/* Trust badges */}
          <div className="mt-8 grid grid-cols-3 gap-3">
            {[1, 2, 3].map(n => (
              <div key={n} className="flex flex-col items-center gap-2 bg-slate-50 rounded-2xl py-3 px-2">
                <div className="w-6 h-6 rounded-full bg-slate-200"></div>
                <div className="w-16 h-3 rounded-full bg-slate-200"></div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  )
}

export default ProdukDetailSkeleton