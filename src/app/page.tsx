"use client";
import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export default function OnwardHome() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", note: "" });

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: hp } = useScroll({ target: heroRef, offset: ["start start", "end end"] });
  const sh = useSpring(hp, { stiffness: 95, damping: 26 });
  const fw = useTransform(sh, [0, 0.72], ["42vw", "100vw"]);
  const fh = useTransform(sh, [0, 0.72], ["54vh", "100vh"]);
  const sc = useTransform(sh, [0, 1], [1.22, 1]);
  const fade = useTransform(sh, [0, 0.4], [1, 0]);
  const capIn = useTransform(sh, [0.58, 0.85], [0, 1]);

  const scRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: sp } = useScroll({ target: scRef, offset: ["start end", "end start"] });
  const ss = useSpring(sp, { stiffness: 85, damping: 24 });
  const lx = useTransform(ss, [0.05, 0.52], [-260, 0]);
  const lr = useTransform(ss, [0.05, 0.52], [-14, 0]);
  const rx = useTransform(ss, [0.05, 0.52], [260, 0]);
  const rr = useTransform(ss, [0.05, 0.52], [14, 0]);

  return (
    <div className="min-h-screen bg-[#F5EFE6] text-[#1D1815]">
      <header className="fixed top-0 right-0 left-0 z-50 mix-blend-difference">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-6 text-[11px] uppercase tracking-[0.26em] text-white lg:px-12">
          <a href="#">Onward Photography Co</a>
          <a href="#inquire" className="underline underline-offset-4">Nashville, TN</a>
        </div>
      </header>
      <section ref={heroRef} className="relative h-[240vh]">
        <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
          <motion.div style={{ opacity: fade }} className="pointer-events-none absolute top-24 z-20 text-center">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#A8643B]">BY MEKENNAH RODRIGUEZ WARD · NASHVILLE, TN</p>
            <h1 className="font-serif mt-2 text-4xl sm:text-6xl">Onward Photography Co</h1>
          </motion.div>
          <motion.div style={{ width: fw, height: fh }} className="relative z-10 min-w-[300px] overflow-hidden bg-[#1D1815] shadow-2xl">
            <motion.img style={{ scale: sc }} src="/images/hero.jpg" alt="Candlelit Nashville wedding editorial" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/15" />
            <motion.div style={{ opacity: capIn }} className="absolute right-8 bottom-12 left-8 text-[#F5EFE6] lg:right-14 lg:left-14">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#E6C59E]">ELEVATED · EMOTIONAL · TIMELESS, NEVER TRENDY</p>
              <p className="font-serif mt-2 text-4xl sm:text-6xl">Letting light speak across Tennessee.</p>
            </motion.div>
          </motion.div>
          <motion.p style={{ opacity: fade }} className="pointer-events-none absolute bottom-8 text-[10px] uppercase tracking-[0.3em] text-[#1D1815]/55">SCROLL TO EXPAND ↓</motion.p>
        </div>
      </section>
      <section ref={scRef} className="overflow-hidden border-y border-[#1D1815]/12 bg-[#ECE4D8] py-28 lg:py-40">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#A8643B]">WEDDINGS · BRANDING · BOUDOIR · FAMILY</p>
          <h2 className="font-serif mt-3 mb-14 text-4xl sm:text-6xl">Selected Nashville Galleries</h2>
          <div className="grid gap-10 md:grid-cols-2">
            <motion.div style={{ x: lx, rotate: lr }} className="bg-white p-3 shadow-2xl">
              <img src="/images/hero.jpg" alt="Nashville wedding story" className="aspect-[4/3] w-full object-cover" />
              <p className="mt-3 text-[10px] uppercase tracking-[0.24em] text-[#1D1815]/60">01 / TIMELESS WEDDINGS &amp; RECEPTIONS</p>
            </motion.div>
            <motion.div style={{ x: rx, rotate: rr }} className="bg-white p-3 shadow-2xl">
              <img src="/images/editorial.jpg" alt="Editorial boudoir and branding" className="aspect-[4/3] w-full object-cover" />
              <p className="mt-3 text-[10px] uppercase tracking-[0.24em] text-[#1D1815]/60">02 / INTIMATE BOUDOIR &amp; BRANDING</p>
            </motion.div>
          </div>
        </div>
      </section>
      <section id="inquire" className="py-24 lg:py-32">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#A8643B]">ONWARDPHOTOGRAPHYCO@GMAIL.COM · (713) 248-0453</p>
          <h2 className="font-serif mt-3 text-4xl sm:text-5xl">Inquire with Mekennah</h2>
          {sent ? <p className="font-serif mt-8 border-t border-[#1D1815] pt-6 text-2xl italic">Thank you, {form.name}. Mekennah will reply to {form.email} shortly.</p> : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="mt-10 grid gap-8 sm:grid-cols-2">
              <input required type="text" placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="border-b border-[#1D1815]/30 bg-transparent pb-3 text-sm outline-none focus:border-[#A8643B]" />
              <input required type="email" placeholder="Email address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="border-b border-[#1D1815]/30 bg-transparent pb-3 text-sm outline-none focus:border-[#A8643B]" />
              <input type="text" placeholder="Wedding date or session type" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} className="border-b border-[#1D1815]/30 bg-transparent pb-3 text-sm outline-none focus:border-[#A8643B] sm:col-span-2" />
              <button type="submit" className="w-fit border border-[#1D1815] bg-[#1D1815] px-10 py-4 text-[11px] uppercase tracking-[0.22em] text-[#F5EFE6] transition hover:bg-transparent hover:text-[#1D1815]">Send Inquiry</button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
