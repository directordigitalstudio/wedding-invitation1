
import React from "react";

const haldiDetails = {
  groom: "Rahul",
  bride: "Priya",
  date: "12 February 2027",
  time: "10:00 AM",
  venue: "Royal Wedding Palace",
  address: "Jalna, Maharashtra",
  photo:
    "https://images.unsplash.com/photo-1519741497674-611481863552?w=1400",
};

export default function Haldi() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#fffaf0] text-[#624321]">

      {/* Decorative Background */}
      <div className="relative">

        <div className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-yellow-200/40 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 top-60 h-72 w-72 rounded-full bg-orange-200/40 blur-3xl" />

        {/* Hero Section */}
        <section className="relative px-5 pb-16 pt-14 sm:px-10 lg:px-20 lg:pt-20">

          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

            {/* Text */}
            <div className="relative z-10 text-center lg:text-left">

              <p className="mb-5 text-xs font-semibold tracking-[0.4em] text-[#b58b37]">
                ✦ A DAY FULL OF LOVE & HAPPINESS ✦
              </p>

              <h1 className="font-serif text-6xl font-medium leading-tight text-[#76501e] sm:text-7xl lg:text-8xl">
                Haldi
                <span className="block italic text-[#d5a329]">
                  Ceremony
                </span>
              </h1>

              <div className="my-7 flex items-center justify-center gap-4 lg:justify-start">
                <span className="h-px w-12 bg-[#d3aa5d]" />
                <span className="text-2xl text-[#d3aa5d]">✿</span>
                <span className="h-px w-12 bg-[#d3aa5d]" />
              </div>

              <p className="mx-auto max-w-md font-serif text-xl leading-relaxed text-[#94764b] lg:mx-0 lg:text-2xl">
                A beautiful beginning to a lifetime of togetherness,
                filled with sunshine, laughter and blessings.
              </p>

              <div className="mt-9">
                <p className="font-serif text-3xl text-[#704a1e]">
                  {haldiDetails.groom}
                  <span className="mx-3 text-[#d6a832]">♥</span>
                  {haldiDetails.bride}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">

                <div className="rounded-full border border-[#e8d5a7] bg-white/70 px-6 py-3 text-sm">
                  ✿ {haldiDetails.date}
                </div>

                <div className="rounded-full border border-[#e8d5a7] bg-white/70 px-6 py-3 text-sm">
                  ◷ {haldiDetails.time}
                </div>

              </div>

              <a
                href="#haldi-details"
                className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#bd8c24] px-8 py-4 text-sm font-medium tracking-wide text-white shadow-lg shadow-yellow-900/10 transition duration-300 hover:-translate-y-1 hover:bg-[#93681a]"
              >
                Explore Celebration
                <span>↓</span>
              </a>

            </div>

            {/* Couple Image */}
            <div className="relative mx-auto w-full max-w-lg">

              <div className="absolute -inset-4 rounded-t-[220px] rounded-b-[30px] border border-[#dfbc69]" />

              <div className="relative overflow-hidden rounded-t-[210px] rounded-b-[25px] border-[9px] border-white shadow-2xl">

                <img
                  src={haldiDetails.photo}
                  alt="Rahul and Priya"
                  className="h-[480px] w-full object-cover transition duration-700 hover:scale-105 sm:h-[560px]"
                />

              </div>

              <div className="absolute -left-5 top-20 text-5xl text-[#d5a329]">
                ✿
              </div>

              <div className="absolute -bottom-5 -right-3 text-6xl text-[#d5a329]">
                ❀
              </div>

            </div>

          </div>
        </section>

        {/* Haldi Details */}
        <section
          id="haldi-details"
          className="relative bg-[#f6e8bd] px-5 py-20 sm:px-10"
        >

          <div className="mx-auto max-w-5xl text-center">

            <p className="text-xs font-semibold tracking-[0.4em] text-[#a77c2d]">
              THE JOYFUL CELEBRATION
            </p>

            <h2 className="mt-5 font-serif text-4xl text-[#76501e] sm:text-5xl">
              Let The Festivities Begin
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-[#8d7142] sm:text-base">
              With the blessings of our families, we invite you
              to join us for a beautiful Haldi celebration.
              Your presence will make our special day even more memorable.
            </p>

            <div className="mt-12 grid gap-5 sm:grid-cols-3">

              <div className="rounded-2xl border border-[#dfc47e] bg-[#fffaf0] p-8 shadow-sm transition hover:-translate-y-2">
                <span className="text-4xl">📅</span>
                <h3 className="mt-5 font-serif text-2xl">Date</h3>
                <p className="mt-3 text-sm text-[#96713a]">
                  {haldiDetails.date}
                </p>
              </div>

              <div className="rounded-2xl border border-[#dfc47e] bg-[#fffaf0] p-8 shadow-sm transition hover:-translate-y-2">
                <span className="text-4xl">🕙</span>
                <h3 className="mt-5 font-serif text-2xl">Time</h3>
                <p className="mt-3 text-sm text-[#96713a]">
                  {haldiDetails.time}
                </p>
              </div>

              <div className="rounded-2xl border border-[#dfc47e] bg-[#fffaf0] p-8 shadow-sm transition hover:-translate-y-2">
                <span className="text-4xl">📍</span>
                <h3 className="mt-5 font-serif text-2xl">Venue</h3>
                <p className="mt-3 text-sm text-[#96713a]">
                  {haldiDetails.venue}
                </p>
              </div>

            </div>

          </div>
        </section>

        {/* Venue */}
        <section className="px-5 py-20 text-center">

          <p className="text-xs font-semibold tracking-[0.4em] text-[#b58b37]">
            JOIN US
          </p>

          <h2 className="mt-4 font-serif text-4xl text-[#76501e] sm:text-5xl">
            Celebrate With Us
          </h2>

          <p className="mt-5 font-medium">
            {haldiDetails.venue}
          </p>

          <p className="mt-2 text-sm text-[#94764b]">
            {haldiDetails.address}
          </p>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Jalna+Maharashtra"
            target="_blank"
            rel="noreferrer"
            className="mt-7 inline-block rounded-full border border-[#c69b42] px-8 py-3 text-sm text-[#946c25] transition hover:bg-[#c69b42] hover:text-white"
          >
            View Location on Google Maps ↗
          </a>

          <div className="mt-16">
            <p className="text-sm tracking-[0.3em] text-[#b58b37]">
              WITH LOVE & BLESSINGS
            </p>

            <h2 className="mt-5 font-serif text-4xl text-[#76501e]">
              {haldiDetails.groom} ♥ {haldiDetails.bride}
            </h2>
          </div>

        </section>

      </div>
    </main>
  );
}
