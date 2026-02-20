<template>
  <section class="py-14 sm:py-24 relative">
    <div class="absolute inset-0 bg-gradient-to-b from-rok-black to-rok-dark/30"></div>

    <div class="relative z-10 max-w-7xl mx-auto px-5 sm:px-6">
      <div class="text-center mb-10 sm:mb-16">
        <p class="text-[11px] sm:text-xs uppercase tracking-[0.3em] font-semibold text-rok-pink mb-3">Success Stories</p>
        <h2 class="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight">
          Hear from Our <span class="gradient-text">Franchise Owners</span>
        </h2>
      </div>

      <div class="grid lg:grid-cols-2 gap-6 sm:gap-8 items-start">
        <div class="card-glow rounded-2xl overflow-hidden">
          <div class="aspect-video bg-rok-dark flex items-center justify-center relative group cursor-pointer">
            <img src="/images/franchise-owner.png" alt="Franchise owner testimonial" class="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-70 transition-opacity" />
            <div class="absolute inset-0 bg-gradient-to-t from-rok-black/80 to-transparent"></div>
            <div class="relative z-10 w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-rok-pink/90 flex items-center justify-center group-hover:scale-110 transition-transform">
              <svg class="w-6 h-6 sm:w-7 sm:h-7 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
          <div class="p-5 sm:p-6">
            <p class="text-white/50 text-sm italic leading-relaxed">
              "Opening my BodyROK studio was the best business decision I've ever made. The support from HQ is incredible, and the recurring revenue model gives me peace of mind."
            </p>
            <div class="mt-4 flex items-center gap-3">
              <div class="w-8 h-8 rounded-full bg-rok-pink/20 flex items-center justify-center text-rok-pink text-xs font-bold">JM</div>
              <div>
                <p class="text-sm font-semibold">Jessica M.</p>
                <p class="text-[11px] text-white/35">Franchise Owner — San Francisco</p>
              </div>
            </div>
          </div>
        </div>

        <div class="space-y-4 sm:space-y-6">
          <div
            v-for="(quote, i) in quotes"
            :key="i"
            class="card-glow rounded-2xl p-5 sm:p-6"
          >
            <div class="flex gap-1 mb-3">
              <svg v-for="n in 5" :key="n" class="w-3.5 h-3.5 sm:w-4 sm:h-4 text-rok-pink" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </div>
            <p class="text-white/50 text-sm italic leading-relaxed">"{{ quote.text }}"</p>
            <div class="mt-4 flex items-center gap-3">
              <div class="w-8 h-8 rounded-full bg-rok-purple/20 flex items-center justify-center text-rok-purple text-xs font-bold">{{ quote.initials }}</div>
              <div>
                <p class="text-sm font-semibold">{{ quote.name }}</p>
                <p class="text-[11px] text-white/35">{{ quote.role }}</p>
              </div>
            </div>
          </div>

          <RouterLink
            to="/testimonials"
            class="inline-flex items-center gap-2 text-sm font-semibold text-rok-pink hover:text-white transition-colors group py-2"
          >
            View All Testimonials
            <svg class="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </RouterLink>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { RouterLink } from 'vue-router'

const quotes = [
  { text: 'I looked at five different Pilates franchises. BodyROK stood out because of the proprietary equipment and the genuine care from the leadership team.', name: 'Michael R.', initials: 'MR', role: 'Franchise Owner — Los Angeles' },
  { text: 'The low overhead and compact footprint meant I was profitable faster than my projections. My second studio opens next quarter.', name: 'Sarah K.', initials: 'SK', role: 'Multi-Unit Owner — Austin' },
]
</script>
