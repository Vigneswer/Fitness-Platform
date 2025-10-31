export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center text-center px-6 ">
      <div className="max-w-2xl  ">
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
          Transform Your <span className="text-fuchsia-800">Fitness Journey</span>
        </h1>
        <p className="text-white/70 text-lg">
          Connect with expert trainers, track progress, and stay motivated — all in one platform.
        </p>
        <div className="mt-6 flex justify-center gap-4">
          <button className="bg-fuchsia-700/60 text-black font-semibold px-6 py-3 rounded-lg pointer-events-auto">Get Started</button>
          <button className="border border-white/20 px-6 py-3 rounded-lg text-white/80 hover:bg-white/10 pointer-events-auto">Learn More</button>
        </div>
      </div>
       
    </section>
  );
}
