import React from 'react';
import { motion } from 'motion/react';
import { Send, Twitter } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-neutral-50 font-sans selection:bg-white/30 relative overflow-hidden">
      {/* Background Glow Effect matching the image's top light */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden flex justify-center">
        <div className="absolute top-[-20%] w-[800px] h-[600px] bg-white/10 blur-[120px] rounded-full opacity-60 mix-blend-screen"></div>
        <div className="absolute top-[-10%] w-[400px] h-[400px] bg-white/20 blur-[100px] rounded-full opacity-80 mix-blend-screen"></div>
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Hero Section */}
        <header className="flex-none pt-20 pb-12 px-6 flex flex-col items-center justify-center text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative mb-10 w-full max-w-sm md:max-w-md mx-auto group"
          >
            <div className="absolute inset-0 bg-white/20 blur-[80px] rounded-full group-hover:bg-white/30 transition-colors duration-700"></div>
            <img 
              src="/hero.jpg" 
              alt="Ascend to Greatness" 
              className="relative z-10 w-full h-auto rounded-2xl border border-white/10 shadow-[0_0_60px_rgba(255,255,255,0.15)] object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter uppercase mb-6 text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-500"
            style={{ textShadow: '0 0 40px rgba(255,255,255,0.1)' }}
          >
            Ascend to <br/> Greatness
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-lg md:text-xl text-neutral-400 max-w-2xl mx-auto font-medium tracking-wide uppercase"
          >
            Growth. Ambition. Community.
          </motion.p>
        </header>

        {/* Links Section */}
        <main className="flex-grow">
          <section className="py-12 px-6 max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <motion.a
                href="https://t.me/BIGCITI_KING"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                whileHover={{ scale: 1.02, y: -5 }}
                whileTap={{ scale: 0.98 }}
                className="group relative overflow-hidden rounded-3xl bg-neutral-900/50 backdrop-blur-sm border border-neutral-800 p-10 flex flex-col items-center text-center transition-all hover:border-neutral-600 hover:shadow-[0_0_40px_rgba(255,255,255,0.1)]"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="w-20 h-20 rounded-full bg-neutral-950 border border-neutral-800 flex items-center justify-center mb-6 group-hover:bg-white group-hover:border-white transition-colors duration-500 shadow-inner">
                  <Send className="w-8 h-8 text-white group-hover:text-black transition-colors duration-500 ml-[-2px] mt-[2px]" />
                </div>
                <h2 className="text-2xl font-bold mb-2 tracking-tight">Telegram</h2>
                <p className="text-neutral-400 font-medium">Join the Community</p>
              </motion.a>

              <motion.a
                href="https://x.com/bigolaethereal"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
                whileHover={{ scale: 1.02, y: -5 }}
                whileTap={{ scale: 0.98 }}
                className="group relative overflow-hidden rounded-3xl bg-neutral-900/50 backdrop-blur-sm border border-neutral-800 p-10 flex flex-col items-center text-center transition-all hover:border-neutral-600 hover:shadow-[0_0_40px_rgba(255,255,255,0.1)]"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="w-20 h-20 rounded-full bg-neutral-950 border border-neutral-800 flex items-center justify-center mb-6 group-hover:bg-white group-hover:border-white transition-colors duration-500 shadow-inner">
                  <Twitter className="w-8 h-8 text-white group-hover:text-black transition-colors duration-500" />
                </div>
                <h2 className="text-2xl font-bold mb-2 tracking-tight">X (Twitter)</h2>
                <p className="text-neutral-400 font-medium">Follow the Journey</p>
              </motion.a>
            </div>
          </section>

          {/* Vision Section */}
          <section className="py-32 px-6 relative">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neutral-900/20 to-transparent pointer-events-none"></div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-4xl mx-auto text-center relative z-10"
            >
              <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-neutral-500 mb-6">
                The Vision
              </h2>
              <p className="text-2xl md:text-4xl lg:text-5xl text-neutral-200 leading-tight font-medium tracking-tight">
                We believe in the power of relentless ambition and the strength of united digital communities. Every step forward is a step towards building an empire.
              </p>
              <div className="mt-12 w-px h-24 bg-gradient-to-b from-neutral-500 to-transparent mx-auto opacity-50"></div>
            </motion.div>
          </section>
        </main>

        {/* Footer */}
        <footer className="py-12 px-6 border-t border-neutral-900/50 bg-[#050505]/80 backdrop-blur-md relative z-20">
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex flex-col items-center md:items-start gap-2">
              <span className="text-lg font-bold tracking-widest uppercase">Bigciti King</span>
              <span className="text-neutral-600 text-sm">
                © {new Date().getFullYear()} All rights reserved.
              </span>
            </div>
            <div className="flex items-center gap-8">
              <a 
                href="https://t.me/BIGCITI_KING" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-neutral-500 hover:text-white transition-colors text-sm font-medium uppercase tracking-wider flex items-center gap-2"
              >
                <Send className="w-4 h-4" />
                Telegram
              </a>
              <a 
                href="https://x.com/bigolaethereal" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-neutral-500 hover:text-white transition-colors text-sm font-medium uppercase tracking-wider flex items-center gap-2"
              >
                <Twitter className="w-4 h-4" />
                Twitter
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
