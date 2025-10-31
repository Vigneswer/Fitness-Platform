import React, { useState } from "react";

export default function Navbar() {

 const [open, setOpen] = useState(false);
  return (

      <header className="fixed inset-x-4 top-4 z-50 pointer-events-auto">

      <div className="mx-auto max-w-6xl">

        <div
          className="flex items-center justify-between gap-4 bg-white/6 backdrop-blur-md border border-white/10 rounded-xl p-3"
          role="navigation" 
        >

      
          <div className="flex items-center gap-6">

            <div className="flex items-center gap-2">

              <div className="rounded-full bg-fuchsia-700/70 p-2 text-[#061025]">
                <span className="material-icons" aria-hidden>fitness_center</span>

              </div>
              
              <span className="font-semibold text-lg">FitFusion</span>
            </div>

            <nav className="hidden md:flex gap-4 text-sm text-white/90">
              <p className="hover:text-fuchsia-700/50">Features</p>
              <p className="hover:text-fuchsia-700/50">Roles</p>
              <p className="hover:text-fuchsia-700/50">About</p>
              <p className="hover:text-fuchsia-700/50">Contact</p>
            </nav>
          </div>

         
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex flex-col text-right text-xs mr-2">
              
            </div>

            <div className="relative">
              <button
                onClick={() => setOpen(!open)}
                className="bg-fuchsia-700/50 text-white font-semibold px-4 py-2 rounded-lg text-sm  "
                aria-expanded={open}
              >
                Get Started
              </button>

              {open && (
                <div className="absolute right-0 mt-2 w-44 bg-white/6 backdrop-blur-md border border-white/10 rounded-lg overflow-hidden">
                  <a href="/login?role=user" className="block px-4 py-3 text-sm hover:bg-white/8">User</a>
                  <a href="/login?role=trainer" className="block px-4 py-3 text-sm hover:bg-white/8">Trainer</a>
                  <a href="/login?role=admin" className="block px-4 py-3 text-sm hover:bg-white/8">Admin</a>
                </div>
              )}
            </div>

            
          </div>
        </div>
      </div>
    </header>
  );
}