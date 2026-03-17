export default function BoysSlideshow() {
  const images = [
    "/Screenshot 2026-03-16 233834.png",
    "/Screenshot 2026-03-16 233846.png",
    "/Screenshot 2026-03-16 233909.png",
  ];

  return (
    <section className="py-12 md:py-16 border-b border-border">
      <div className="container mx-auto px-4">
        <div className="mb-6">
          <span className="breaking-badge">EXCLUSIVE EVIDENCE</span>
        </div>

        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-white">
          Field Reports From the Boys
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 overflow-hidden rounded-2xl border border-white/10">
          <div className="border-r border-white/10 bg-black">
            <img
              src={images[0]}
              alt="Boys image 1"
              className="h-[260px] md:h-[320px] w-full object-cover"
            />
          </div>

          <div className="border-r border-white/10 bg-black">
            <img
              src={images[1]}
              alt="Boys image 2"
              className="h-[260px] md:h-[320px] w-full object-contain"
            />
          </div>

          <div className="bg-black">
            <img
              src={images[2]}
              alt="Boys image 3"
              className="h-[260px] md:h-[320px] w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}