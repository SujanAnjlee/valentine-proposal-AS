"use client"; // This tells Next.js this component has interactivity (state, clicks)

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion"; // Animation library
import confetti from "canvas-confetti"; // For the confetti explosion
import { Heart, Flower, Smile, ArrowRight, Calendar } from "lucide-react"; // Icons
import { siteConfig } from './config.mjs';

// --- 1. Background Component ---
// This creates the scattered floating elements in the background
const FloatingBackground = () => {
  // We use emojis and icons for the background
  const items = ["🌹", "🍫", "❤️", "🌺", "🧁", "✨", "💌", "🧸"];
  
  // Create an array of random positions
  const [elements, setElements] = useState([]);

  useEffect(() => {
    // Generate random positions only on the client side to avoid server mismatches
    const newElements = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      content: items[Math.floor(Math.random() * items.length)],
      left: Math.random() * 100 + "%",
      top: Math.random() * 100 + "%",
      duration: Math.random() * 10 + 10, // Random float speed
      delay: Math.random() * 5,
    }));
    setElements(newElements);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {elements.map((el) => (
        <motion.div
          key={el.id}
          initial={{ y: 0, opacity: 0 }}
          animate={{
            y: [0, -100, 0], // Float up and down
            opacity: [0, 1, 0], // Fade in and out
          }}
          transition={{
            duration: el.duration,
            repeat: Infinity,
            delay: el.delay,
            ease: "easeInOut",
          }}
          style={{
            position: "absolute",
            left: el.left,
            top: el.top,
            fontSize: "2rem",
          }}
        >
          {el.content}
        </motion.div>
      ))}
    </div>
  );
};

// --- 2. Main Page Logic ---
export default function Home() {
  const [page, setPage] = useState(0); // Tracks which "page" of the book we are on
  const [dateIdea, setDateIdea] = useState(""); // Stores her input

  // Function to trigger confetti
  const launchFireworks = () => {
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const random = (min, max) => Math.random() * (max - min) + min;

    const interval = setInterval(function () {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: random(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: random(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);
  };

  const nextPage = () => setPage(page + 1);

  const handleFinalYes = () => {
    launchFireworks();
    nextPage();
  };

  // The content for our "book" pages
  // We use a switch statement to decide what to render based on 'page' state
  const renderContent = () => {
    switch (page) {
      case 0:
        return (
          <div className="text-center space-y-6">
            <h1 className="text-3xl font-bold text-rose-600">Hi Mayalu❤️</h1>
            <p className="text-gray-600 text-lg">
              First of all, you are my everything <br />
              And i take this moment to appreciate You🌹
            </p>
            <button
              onClick={nextPage}
              className="mt-4 px-6 py-3 bg-rose-500 text-white rounded-full font-semibold shadow-lg hover:bg-rose-600 transition flex items-center gap-2 mx-auto"
            >
              I am listening <ArrowRight size={20} />
            </button>
          </div>
        );
      case 1:
        return (
          <div className="text-center space-y-6">
            <h1 className="text-3xl font-bold text-rose-600">Miss {siteConfig.valentineName}</h1>
            <p className="text-gray-600 text-sm">
              The most wonderful person on earth 🧸   
            </p>
            <p className="text-gray-500 text-sm">
              I might not be the best boyfriend. But.. i shall always be patient, dilligent, progressive, and positive to make sure you feel loved. Even if I fail sometimes.
            </p>
            <button
              onClick={nextPage}
              className="mt-4 px-6 py-3 bg-rose-500 text-white rounded-full font-semibold shadow-lg hover:bg-rose-600 transition mx-auto"
            >
              😏😏😏
            </button>
          </div>
        );
      case 2:
        return (
          <div className="text-center space-y-6">
            <h1 className="text-3xl font-bold text-rose-600">This Valentines💌</h1>
            <p className="text-gray-600 text-sm">
              I want to celebrate us with you🌺, embrace the bond we share, reflect on the shortcomings, plan our future together. I want to give you all the happiness, safety, and dependability that you deserve🌹, and i would push more than my limits to be truly able to do so.❤️
            </p>
            <p className="text-gray-500 text-sm">
              And i will ask you out properly when we meet again🍫
            </p>
            <button
              onClick={nextPage}
              className="mt-4 px-6 py-3 bg-rose-500 text-white rounded-full font-semibold shadow-lg hover:bg-rose-600 transition mx-auto"
            >
              😏😏😏
            </button>
          </div>
        );
      case 3:
        return (
          <div className="text-center space-y-6">
            <h1 className="text-2xl font-bold text-rose-600">So, I hereby ask you out virtually😃</h1>
            <p className="text-gray-600">
              A proper date, when we meet on your comfortable time. <br />
              You can type in anything below.
            </p>
            <input
              type="text"
              placeholder={`e.g. ${siteConfig.specialMessage}`}
              className="w-full p-3 border-2 border-rose-200 rounded-lg focus:outline-none focus:border-rose-500 text-gray-700"
              value={dateIdea}
              onChange={(e) => setDateIdea(e.target.value)}
            />
            <button
              onClick={nextPage}
              disabled={!dateIdea}
              className={`mt-4 px-6 py-3 rounded-full font-semibold shadow-lg transition mx-auto ${
                dateIdea
                  ? "bg-rose-500 text-white hover:bg-rose-600"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
              Hmm, Maybe 🔒
            </button>
          </div>
        );
      case 4:
        return (
          <div className="text-center space-y-6">
            <h1 className="text-3xl font-bold text-rose-600">Will you be my VALENTINE</h1>
            <h2 className="text-xl text-rose-400">🥹👉👈</h2>
            
            <div className="flex justify-center gap-4 mt-8">
              <button
                onClick={handleFinalYes}
                className="px-8 py-4 bg-red-500 text-white text-xl font-bold rounded-full shadow-xl transform hover:scale-110 transition animate-bounce"
              >
                YES! ❤️
              </button>
            </div>
            <p className="text-xs text-gray-400 mt-4">
              NO
            </p>
          </div>
        );
      case 5:
        return (
          <div className="text-center space-y-4">
            <div className="text-6xl mb-4">💌</div>
            <h1 className="text-4xl font-bold text-rose-600 handwriting">
              It's a Date!
            </h1>
            <div className="bg-rose-50 p-4 rounded-lg border border-rose-200 mt-4">
              <p className="text-gray-600 font-semibold">Your Response</p>
              <p className="text-xl text-rose-700">{dateIdea}</p>
            </div>
            <p className="text-gray-500 mt-4">
              See you soon, Have a good day <br/> I love you!❤️❤️❤️
            </p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <main className="min-h-screen bg-white flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Elements */}
      <FloatingBackground />

      {/* The Book Container */}
      <div className="z-10 w-full max-w-md perspective-1000">
        <motion.div
          className="bg-white/90 backdrop-blur-sm shadow-2xl rounded-2xl p-8 border border-rose-100 min-h-[400px] flex flex-col justify-center items-center relative overflow-hidden"
          layout
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {/* Decorative Corner Flowers */}
          <Flower className="absolute top-[-20px] left-[-20px] text-rose-200 w-24 h-24 rotate-[-45deg]" />
          <Heart className="absolute bottom-[-20px] right-[-20px] text-rose-200 w-24 h-24 rotate-[45deg]" />

          {/* Page Transition Animation */}
          <AnimatePresence mode="wait">
            <motion.div
              key={page}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              className="w-full z-20"
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>

          {/* Page Progress Indicator */}
          {page < 5 && (
            <div className="absolute bottom-4 flex gap-2">
              {[0, 1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className={`h-2 w-2 rounded-full transition-colors ${
                    i === page ? "bg-rose-500" : "bg-rose-200"
                  }`}
                />
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </main>
  );
}