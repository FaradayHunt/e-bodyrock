<script setup>
import { ref } from 'vue'

const form = ref({
  name: '',
  email: '',
  phone: '',
  location: '',
  netWorth: '',
})

const submitted = ref(false)
const submitting = ref(false)

async function handleSubmit() {
  submitting.value = true
  try {
    // POST to webhook/Formspree endpoint
    // await fetch('https://formspree.io/f/YOUR_ID', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form.value) })
    await new Promise(r => setTimeout(r, 800))
    submitted.value = true
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <section id="inquiry" class="relative flex items-center pt-20">
    <div class="absolute inset-0 z-0">
      <img src="/images/hero-bg.png" alt="" class="w-full h-full object-cover opacity-40" />
      <div class="absolute inset-0 bg-gradient-to-b from-rok-black/60 via-rok-black/80 to-rok-black"></div>
    </div>

    <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-14 w-full">
      <div class="grid lg:grid-cols-2 gap-6 lg:gap-20 items-center">
        <div class="order-1 lg:order-1">
          <p class="text-[11px] sm:text-xs uppercase tracking-[0.3em] font-semibold text-rok-pink mb-2 sm:mb-4">Franchise Opportunity</p>
          <h1 class="text-[1.7rem] sm:text-5xl lg:text-6xl font-black leading-[1.08] tracking-tight">
            Own the Future of
            <span class="gradient-text block">Pilates Fitness</span>
          </h1>
          <p class="text-white/50 text-sm sm:text-lg mt-3 sm:mt-6 max-w-lg leading-relaxed">
            Join the fastest-growing reformer Pilates brand. Premium studios, proprietary equipment, and a proven recurring revenue model built for ambitious franchise partners.
          </p>
          <div class="flex items-center gap-4 sm:gap-6 mt-5 sm:mt-8">
            <div class="text-center">
              <p class="text-xl sm:text-3xl font-black gradient-text">50+</p>
              <p class="text-[10px] sm:text-[11px] uppercase tracking-wider text-white/40 mt-0.5">Studios</p>
            </div>
            <div class="w-px h-7 sm:h-10 bg-white/10"></div>
            <div class="text-center">
              <p class="text-xl sm:text-3xl font-black gradient-text">98%</p>
              <p class="text-[10px] sm:text-[11px] uppercase tracking-wider text-white/40 mt-0.5">Retention</p>
            </div>
            <div class="w-px h-7 sm:h-10 bg-white/10"></div>
            <div class="text-center">
              <p class="text-xl sm:text-3xl font-black gradient-text">#1</p>
              <p class="text-[10px] sm:text-[11px] uppercase tracking-wider text-white/40 mt-0.5">Rated</p>
            </div>
          </div>
        </div>

        <div class="order-2 lg:order-2 card-glow rounded-2xl p-5 sm:p-8 lg:p-10 bg-rok-card/80 backdrop-blur-sm">
          <div v-if="!submitted">
            <h2 class="text-lg sm:text-xl font-bold mb-1">Start Your Franchise Journey</h2>
            <p class="text-white/40 text-sm mb-5 sm:mb-6">Fill out the form and we'll be in touch within 24 hours.</p>
            <form @submit.prevent="handleSubmit" class="space-y-3 sm:space-y-4">
              <input
                v-model="form.name"
                type="text"
                placeholder="Full Name *"
                required
                class="w-full bg-rok-dark border border-white/10 rounded-xl px-4 py-3 text-base sm:text-sm text-white placeholder-white/30 focus:outline-none focus:border-rok-pink/60 focus:ring-1 focus:ring-rok-pink/30 transition-colors"
              />
              <input
                v-model="form.email"
                type="email"
                placeholder="Email Address *"
                required
                class="w-full bg-rok-dark border border-white/10 rounded-xl px-4 py-3 text-base sm:text-sm text-white placeholder-white/30 focus:outline-none focus:border-rok-pink/60 focus:ring-1 focus:ring-rok-pink/30 transition-colors"
              />
              <input
                v-model="form.phone"
                type="tel"
                placeholder="Phone Number *"
                required
                class="w-full bg-rok-dark border border-white/10 rounded-xl px-4 py-3 text-base sm:text-sm text-white placeholder-white/30 focus:outline-none focus:border-rok-pink/60 focus:ring-1 focus:ring-rok-pink/30 transition-colors"
              />
              <input
                v-model="form.location"
                type="text"
                placeholder="Preferred Location / Market"
                class="w-full bg-rok-dark border border-white/10 rounded-xl px-4 py-3 text-base sm:text-sm text-white placeholder-white/30 focus:outline-none focus:border-rok-pink/60 focus:ring-1 focus:ring-rok-pink/30 transition-colors"
              />
              <select
                v-model="form.netWorth"
                required
                class="w-full bg-rok-dark border border-white/10 rounded-xl px-4 py-3 text-base sm:text-sm text-white placeholder-white/30 focus:outline-none focus:border-rok-pink/60 focus:ring-1 focus:ring-rok-pink/30 transition-colors appearance-none"
              >
                <option value="" disabled class="text-white/30">Net Worth Range *</option>
                <option value="500k-1m">$500K – $1M</option>
                <option value="1m-2m">$1M – $2M</option>
                <option value="2m-5m">$2M – $5M</option>
                <option value="5m+">$5M+</option>
              </select>
              <button
                type="submit"
                :disabled="submitting"
                class="w-full btn-gradient text-white font-bold py-3.5 rounded-xl text-sm uppercase tracking-wider disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {{ submitting ? 'Submitting...' : 'Request Franchise Info' }}
              </button>
              <p class="text-[11px] text-white/25 text-center">
                By submitting, you agree to our privacy policy. This is not an offer to sell a franchise.
              </p>
            </form>
          </div>

          <div v-else class="text-center py-8">
            <div class="w-16 h-16 rounded-full bg-rok-pink/20 flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-rok-pink" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 class="text-xl font-bold">Thank You!</h3>
            <p class="text-white/50 text-sm mt-2">Our franchise team will reach out within 24 hours.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
