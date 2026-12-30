export const BookCardSkeleton = () => (
  <div className="bg-white border border-[#E7E2D9] rounded-2xl overflow-hidden flex flex-col">
    <div className="h-64 skeleton w-full" />
    <div className="p-5 space-y-3">
      <div className="h-5 w-4/5 rounded-lg skeleton" />
      <div className="h-3.5 w-full rounded skeleton" />
      <div className="h-3.5 w-2/3 rounded skeleton" />
      <div className="flex justify-between items-center pt-2">
        <div className="h-4 w-24 rounded skeleton" />
        <div className="h-4 w-16 rounded skeleton" />
      </div>
      <div className="flex justify-between items-center pt-2 border-t border-[#F0ECE4]">
        <div className="h-6 w-20 rounded skeleton" />
        <div className="flex gap-2">
          <div className="h-9 w-20 rounded-xl skeleton" />
          <div className="h-9 w-20 rounded-xl skeleton" />
        </div>
      </div>
    </div>
  </div>
);

export const BookGridSkeleton = ({ count = 8 }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
    {Array.from({ length: count }).map((_, idx) => (
      <BookCardSkeleton key={idx} />
    ))}
  </div>
);

export const DashboardSkeleton = () => (
  <div className="space-y-6 animate-fade-in">
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="h-32 rounded-2xl skeleton" />
      ))}
    </div>
    <div className="h-72 rounded-2xl skeleton" />
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="h-56 rounded-2xl skeleton" />
      <div className="h-56 rounded-2xl skeleton" />
    </div>
  </div>
);

