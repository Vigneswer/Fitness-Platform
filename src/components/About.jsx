import React from "react";

const clients = [
    { name: "Alex", role: "Trainer" },
    { name: "Sara", role: "Yoga Coach" },
    { name: "Chris", role: "Nutritionist" },
    { name: "Emily", role: "Wellness Expert" },
    { name: "Ryan", role: "Strength Coach" },
    { name: "Mia", role: "Cardio Specialist" },
  ];


export default function About() {
  return (
      <section id="about" className="relative py-16  text-white overflow-hidden min-h-[70vh]">
      <div className="max-w-6xl mx-auto px-6 mb-8">
        <h2 className="text-3xl font-bold mb-2">Our Experts</h2>
        <p className="text-white/70">Meet our dedicated team of fitness professionals helping you achieve your goals.</p>
      </div>

      <div className="relative overflow-hidden">
        <div className="flex gap-4 animate-scroll whitespace-nowrap">
          {clients.concat(clients).map((c, i) => (
            <div
              key={i}
              className="inline-block border border-white/10 rounded-lg p-5 w-60 shrink-0 text-center"
            >
              <div className="h-16 w-16 mx-auto mb-3 rounded-full bg-green-400/90"></div>
              <h3 className="font-semibold text-lg">{c.name}</h3>
              <p className="text-white/70 text-sm">{c.role}</p>
            </div>
          ))}
        </div>
      </div>
       <div
        className="absolute top-0 right-0 h-full w-[25%] bg-transparent pointer-events-auto"
        
      ></div>
    </section>
  );
}
