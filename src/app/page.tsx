"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LOOKS = [
  { id: "weddings", num: "01", title: "Nashville Weddings", sub: "ELEVATED · EMOTIONAL · TIMELESS", img: "/images/hero.jpg", copy: "Romantic Tennessee estate weddings and intimate vows photographed with warm editorial honesty — never trendy presets that age out." },
  { id: "branding", num: "02", title: "Founder & Branding", sub: "EDITORIAL STORYTELLING FOR BUSINESSES", img: "/images/editorial.jpg", copy: "Cohesive brand imagery for Nashville creatives, musicians, and boutique founders built to elevate websites and press kits." },
  { id: "boudoir", num: "03", title: "Intimate Boudoir", sub: "PRIVATE · EMPOWERING · NATURAL LIGHT", img: "/images/editorial.jpg", copy: "Tasteful, sunlit boudoir sessions letting natural window light speak in a calm, respectful environment." },
  { id: "family", num: "04", title: "Family & Milestones", sub: "HEIRLOOM TENNESSEE PORTRAITS", img: "/images/hero.jpg", copy: "Relaxed golden-hour sessions that capture real connection across Nashville and Middle Tennessee." },
];

export default function OnwardInteractiveLookbook() {
  const [active, setActive] = useState(0);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", note: "" });
  const cur = LOOKS[active];

  return (
    <div className="min-h-screen bg-[#1D1815] text-[#F5EFE6] selection:bg-[#A8643B] selection:text-white">
      {/* Full-Viewport Interactive Background-Crossfade Lookbook (Unique to Onward!) */}
      <section className="relative flex min-h-screen flex-col justify-between overflow-hidden px-6 py-8 lg:px-12">
        <AnimatePresence mode="wait">
          <motion.img
            key={cur.id}
            src={cur.img}
            alt={cur.title}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 0.45, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-[#1D1815] via-[#1D1815]/45 to-[#1D1815]/60" />

        <header className="relative z-10 flex items-center justify-between text-[11px] uppercase tracking-[0.26em]">
          <span>Onward Photography Co</span>
          <span className="hidden text-[#E6C59E] sm:block">MEKENNAH RODRIGUEZ WARD · NASHVILLE, TN</span>
          <a href="#inquire" className="border-b border-[#E6C59E] pb-0.5 text-[#E6C59E]">Inquire</a>
        </header>

        <div className="relative z-10 my-16 grid items-end gap-12 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-7">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#E6C59E]">HOVER OR TAP A DISCIPLINE</p>
            {LOOKS.map((l, i) => (
              <button
                key={l.id}
                type="button"
                onMouseEnter={() => setActive(i)}
                onClick={() => setActive(i)}
                className="block text-left transition"
              >
                <span className="font-serif mr-4 text-sm italic text-[#E6C59E]">{l.num}</span>
                <span className={`font-serif text-4xl sm:text-6xl ${active === i ? "text-white italic" : "text-white/35 hover:text-white/75"}`}>
                  {l.title}
                </span>
              </button>
            ))}
          </div>

          <div className="border-l border-white/20 pl-6 lg:col-span-5">
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#E6C59E]">{cur.sub}</p>
            <p className="mt-4 text-sm leading-[1.85] text-white/80">{cur.copy}</p>
            <p className="mt-5 text-[10px] uppercase tracking-[0.24em] text-white/50">5.0★ GOOGLE · @ONWARD.PHOTOGRAPHY</p>
          </div>
        </div>
      </section>

      <section id="inquire" className="bg-[#F5EFE6] py-24 text-[#1D1815]">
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
