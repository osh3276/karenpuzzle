"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function Home() {
  const [mainView, setMainView] = useState<"home" | "card">("home");
  const [homeSubView, setHomeSubView] = useState<"home" | "credits">("home");

  const mainOffset = mainView === "home" ? "0vw" : "-100vw";

  return (
    <div className="min-h-screen bg-zinc-800 overflow-x-hidden">
      <motion.div
        animate={{ x: mainOffset }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
        className="flex w-[200vw] h-screen"
      >
        {/* Home View */}
        <div className="relative w-screen h-screen bg-zinc-800 text-white flex-shrink-0 overflow-hidden">
          <motion.div
            animate={{ y: homeSubView === "home" ? "0%" : "-100%" }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            {/* Home content */}
            <div className="h-screen flex items-center justify-center px-6 py-10 font-sans">
              <div className="w-full max-w-5xl bg-zinc-800 px-6 py-4 sm:px-12 sm:py-6 flex flex-col gap-10">
                <div className="flex flex-col items-start gap-4">
                  <div className="py-2">
                    <p className="text-4xl font-bold leading-tight font-sans">hi honey :D</p>
                  </div>

                  <button
                    type="button"
                    className="group inline-flex items-center gap-3 bg-[#66B848] px-3 py-2 transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                  >
                    <span className="text-4xl font-bold text-white font-sans">under construction</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setMainView("card")}
                    className="inline-flex items-center gap-3 bg-[#DC3838] px-3 py-2 transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                  >
                    <span className="text-4xl font-bold text-white font-sans">a card</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setHomeSubView("credits")}
                    className="inline-flex items-center gap-3 bg-[#3877DC] px-3 py-2 transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                  >
                    <span className="text-4xl font-bold text-white font-sans">credits</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Credits content (below home) */}
            <div className="h-screen relative flex items-center justify-center px-6 py-10 font-sans">
              <button
                onClick={() => setHomeSubView("home")}
                type="button"
                className="absolute top-6 left-6 inline-flex items-center gap-2 bg-zinc-700 px-4 py-2 transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
              >
                <span className="text-xl font-bold text-white font-sans">← back</span>
              </button>

              <div className="w-full max-w-5xl bg-zinc-800 px-6 py-4 sm:px-12 sm:py-6 flex flex-col gap-6">
                <h1 className="font-bold text-6xl font-sans">credits</h1>
                <p className="text-2xl font-sans">
                  me
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Card View */}
        <div className="min-h-screen w-screen bg-zinc-800 text-white flex flex-col items-center justify-center px-2.5 py-10 font-sans relative flex-shrink-0">
          <button
            onClick={() => setMainView("home")}
            type="button"
            className="absolute top-6 left-6 inline-flex items-center gap-2 bg-zinc-700 px-4 py-2 transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
          >
            <span className="text-xl font-bold text-white font-sans">← back</span>
          </button>

          <div className="flex flex-col items-start gap-4 max-w-132.5">
            <h1 className="font-bold text-6xl font-sans">dear karen —</h1>
            <p className="text-2xl font-sans">
              Merry Christmas! I thought I would try something different this year. I&#8217;ve seen people make birthday invitations on websites, and I decided to make you a Christmas card using this unorthodox medium as well. Unfortunately, I didn&#8217;t have time to finish the cool interactive puzzle I had planned. Hopefully I&#8217;ll get it finished for our anniversary. In the meantime, I hope you enjoy the real life puzzle I got. It&#8217;s very pretty lookin&#8217;.
              <br/><br/>
              I suppose this is a nice break from my messy handwriting too. I don&#8217;t know if you&#8217;ve noticed already, but I&#8217;ve opted to use the Mini Motorways font for this website, seeing as you&#8217;ve really taken a liking to the game.
              <br/><br/>
              Merry Christmas, and as always,
              <br/><br/>
              I love you :)
              <br/><br/>
              oliver
            </p>
          </div>
        </div>

      </motion.div>
    </div>
  );
}
