const CheckoutSuccessSkeleton = () => {
  return (
    <>
      <main className="h-screen flex flex-col items-center justify-center">
        <section>
          <div className="font-primary w-[90%] max-w-xl mx-auto py-10 lg:py-20">
            <header>
              {/* Icon circle */}
              <div className="flex items-center justify-center mb-5">
                <div className="w-16 h-16 rounded-full bg-slate-200 animate-pulse"></div>
              </div>
            </header>

            <div className="text-center mb-5">
              {/* Title */}
              <div className="h-7 w-48 bg-slate-200 animate-pulse rounded-lg mx-auto mb-3"></div>
              {/* Description line 1 */}
              <div className="h-4 w-full bg-slate-200 animate-pulse rounded-lg mx-auto mb-2"></div>
              {/* Description line 2 */}
              <div className="h-4 w-3/4 bg-slate-200 animate-pulse rounded-lg mx-auto mb-5"></div>
              {/* Payment code */}
              <div className="h-4 w-40 bg-slate-200 animate-pulse rounded-lg mx-auto"></div>
            </div>

            {/* Button */}
            <div className="h-10 w-36 bg-slate-200 animate-pulse rounded-2xl mx-auto"></div>
          </div>
        </section>
      </main>
    </>
  )
}

export default CheckoutSuccessSkeleton