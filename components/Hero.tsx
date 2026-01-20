import React from "react";

export default function Hero() {
    return (
        <section className="relative flex flex-col items-center justify-center min-h-[90vh] text-center px-4 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/10 via-purple-500/10 to-transparent opacity-40 pointer-events-none" />

            <div className="z-10 max-w-4xl space-y-8">
                <h1 className="text-6xl md:text-8xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-500 animate-in fade-in slide-in-from-bottom-4 duration-1000">
                    We Craft <br />
                    <span className="text-indigo-400">Digital Vibes.</span>
                </h1>

                <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
                    Vibe Studio is a premium creative agency dedicated to transforming brand identities into immersive digital experiences.
                </p>

                <div className="animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-400">
                    <button className="px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-all transform hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.3)]">
                        Get Started
                    </button>
                </div>
            </div>
        </section>
    );
}
