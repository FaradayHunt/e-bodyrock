<script setup>
import CtaBanner from '../components/CtaBanner.vue'

const videoTestimonials = [
  { name: 'Jessica M.', initials: 'JM', location: 'San Francisco, CA', quote: 'The support from HQ made opening day feel seamless. I had a full waitlist before we even launched.', thumb: '/images/franchise-owner.png' },
  { name: 'Michael R.', initials: 'MR', location: 'Los Angeles, CA', quote: 'I compared five franchise concepts. BodyROK\'s proprietary reformers and membership model won me over instantly.', thumb: '/images/class-action.png' },
  { name: 'Sarah K.', initials: 'SK', location: 'Austin, TX', quote: 'We were profitable within four months. Now opening our second location — the multi-unit economics are incredible.', thumb: '/images/studio-exterior.png' },
  { name: 'David L.', initials: 'DL', location: 'Denver, CO', quote: 'Coming from the corporate world, I needed a proven system. BodyROK delivered exactly that — the training program is world-class.', thumb: '/images/hero-bg.png' },
  { name: 'Amanda T.', initials: 'AT', location: 'Miami, FL', quote: 'My members are obsessed. The 98% retention rate isn\'t just a stat — it\'s what I see every single month in my studio.', thumb: '/images/class-action.png' },
  { name: 'Ryan P.', initials: 'RP', location: 'Seattle, WA', quote: 'The compact studio footprint means my overhead stays low. Best ROI of any investment I\'ve made.', thumb: '/images/reformer-equipment.png' },
]

const textQuotes = [
  { name: 'Christine W.', initials: 'CW', location: 'Portland, OR', quote: 'BodyROK changed everything for me. The franchise team held my hand through the entire build-out process. I never felt alone.' },
  { name: 'James H.', initials: 'JH', location: 'Nashville, TN', quote: 'The brand recognition in my market was already strong before I opened. Day one we had 120 founding members signed up.' },
  { name: 'Maria G.', initials: 'MG', location: 'Scottsdale, AZ', quote: 'As a former instructor, I knew the product was amazing. As a franchise owner, I now know the business model is equally brilliant.' },
  { name: 'Tom B.', initials: 'TB', location: 'Chicago, IL', quote: 'My CPA couldn\'t believe the unit economics. Low rent, minimal staff, high-margin memberships — it\'s a textbook business model.' },
]
</script>

<template>
  <div class="pt-16 sm:pt-20">
    <!-- Hero -->
    <section class="py-12 sm:py-20 relative">
      <div class="absolute inset-0 bg-gradient-to-b from-rok-dark to-rok-black"></div>
      <div class="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 text-center">
        <p class="text-[11px] sm:text-xs uppercase tracking-[0.3em] font-semibold text-rok-pink mb-3">Real Owners, Real Results</p>
        <h1 class="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight">
          Franchise <span class="gradient-text">Testimonials</span>
        </h1>
        <p class="text-white/40 text-base sm:text-lg mt-3 sm:mt-4 max-w-xl mx-auto">
          Hear directly from BodyROK franchise owners about their experience building and running their studios.
        </p>
      </div>
    </section>

    <div class="neon-line"></div>

    <!-- Video testimonials -->
    <section class="py-12 sm:py-20">
      <div class="max-w-7xl mx-auto px-5 sm:px-6">
        <h2 class="text-xl sm:text-2xl font-bold mb-6 sm:mb-10">
          Video <span class="gradient-text">Stories</span>
        </h2>

        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          <div
            v-for="(t, i) in videoTestimonials"
            :key="i"
            class="card-glow rounded-2xl overflow-hidden group"
          >
            <div class="aspect-video bg-rok-dark relative cursor-pointer">
              <img :src="t.thumb" :alt="t.name" class="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-70 transition-opacity" />
              <div class="absolute inset-0 bg-gradient-to-t from-rok-black/80 to-transparent"></div>
              <div class="absolute inset-0 flex items-center justify-center">
                <div class="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-rok-pink/80 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <svg class="w-5 h-5 sm:w-6 sm:h-6 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
            </div>
            <div class="p-4 sm:p-5">
              <p class="text-white/50 text-sm italic leading-relaxed line-clamp-3">"{{ t.quote }}"</p>
              <div class="mt-3 sm:mt-4 flex items-center gap-3">
                <div class="w-8 h-8 rounded-full bg-rok-pink/20 flex items-center justify-center text-rok-pink text-xs font-bold">{{ t.initials }}</div>
                <div>
                  <p class="text-sm font-semibold">{{ t.name }}</p>
                  <p class="text-[11px] text-white/35">{{ t.location }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <div class="neon-line"></div>

    <!-- Text quotes -->
    <section class="py-12 sm:py-20">
      <div class="max-w-7xl mx-auto px-5 sm:px-6">
        <h2 class="text-xl sm:text-2xl font-bold mb-6 sm:mb-10">
          What Owners <span class="gradient-text">Say</span>
        </h2>

        <div class="grid sm:grid-cols-2 gap-4 sm:gap-6">
          <div
            v-for="(q, i) in textQuotes"
            :key="i"
            class="card-glow rounded-2xl p-5 sm:p-8"
          >
            <div class="flex gap-1 mb-3 sm:mb-4">
              <svg v-for="n in 5" :key="n" class="w-3.5 h-3.5 sm:w-4 sm:h-4 text-rok-pink" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </div>
            <p class="text-white/60 text-sm italic leading-relaxed">"{{ q.quote }}"</p>
            <div class="mt-4 sm:mt-5 flex items-center gap-3">
              <div class="w-9 h-9 rounded-full bg-rok-purple/20 flex items-center justify-center text-rok-purple text-xs font-bold">{{ q.initials }}</div>
              <div>
                <p class="text-sm font-semibold">{{ q.name }}</p>
                <p class="text-[11px] text-white/35">Franchise Owner — {{ q.location }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <CtaBanner />
  </div>
</template>
