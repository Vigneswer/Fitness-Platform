import React from 'react'

const Features = () => {
     const items = [
    { title: "Personalized Workouts", desc: "Custom plans from trainers & AI." , icon: "fitness_center"},
    { title: "Direct Messaging", desc: "One-to-one guidance and accountability." , icon: "chat"},
    { title: "Progress Analytics", desc: "Charts, streaks and milestones." , icon: "trending_up"},
  ];
  return (
     <section className="relative mt-16 min-h-[50vh]" >
      <div className="mx-auto max-w-6xl px-4 ">
        <h2 className="text-2xl font-semibold mb-6">Why Choose FitFusion</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {items.map((it, idx) => (
            <div key={idx} className=" border border-white/6 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <div className="rounded-md bg-green-400/90 p-2 text-[#061025]">
                  <span className="material-icons">{it.icon}</span>
                </div>
                <div>
                  <h3 className="font-semibold">{it.title}</h3>
                  <p className="text-sm text-white/70 mt-1">{it.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
       
    </section>
  );
}

export default Features