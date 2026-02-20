<template>
  <section id="process" class="py-14 sm:py-24 relative">
    <div class="absolute inset-0">
      <img src="/images/abstract-bg.png" alt="" class="w-full h-full object-cover opacity-20" />
      <div class="absolute inset-0 bg-rok-black/90"></div>
    </div>

    <div class="relative z-10 max-w-7xl mx-auto px-5 sm:px-6">
      <div class="text-center mb-10 sm:mb-16">
        <p class="text-[11px] sm:text-xs uppercase tracking-[0.3em] font-semibold text-rok-pink mb-3">Your Journey</p>
        <h2 class="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight">
          The Franchise <span class="gradient-text">Process</span>
        </h2>
        <p class="text-white/40 text-sm mt-3 sm:mt-4 max-w-lg mx-auto">
          From first call to grand opening — here's the roadmap to owning your BodyROK studio.
        </p>
      </div>

      <!-- Desktop timeline -->
      <div class="hidden lg:block">
        <div class="relative">
          <div class="absolute top-6 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-rok-pink/40 to-transparent"></div>
          <div class="grid grid-cols-8 gap-3">
            <div
              v-for="(step, i) in steps"
              :key="i"
              class="relative flex flex-col items-center text-center group"
            >
              <div class="w-12 h-12 rounded-full bg-rok-card border-2 border-rok-pink/40 flex items-center justify-center text-sm font-bold text-rok-pink z-10 group-hover:bg-rok-pink group-hover:text-white group-hover:border-rok-pink transition-all duration-200">
                {{ i + 1 }}
              </div>
              <h4 class="text-sm font-semibold mt-4 mb-1">{{ step.title }}</h4>
              <p class="text-[11px] text-white/35 leading-relaxed">{{ step.desc }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Mobile / tablet timeline -->
      <div class="lg:hidden">
        <div class="grid sm:grid-cols-2 gap-x-8 gap-y-0">
          <div
            v-for="(step, i) in steps"
            :key="i"
            class="relative flex gap-3 sm:gap-4"
          >
            <div class="flex flex-col items-center">
              <div class="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-rok-card border-2 border-rok-pink/40 flex items-center justify-center text-xs sm:text-sm font-bold text-rok-pink shrink-0">
                {{ i + 1 }}
              </div>
              <div v-if="i < steps.length - 1" class="w-0.5 flex-1 bg-rok-pink/20 my-1 sm:hidden"></div>
              <div v-if="i % 2 === 0 || i < steps.length - 1" class="w-0.5 flex-1 bg-rok-pink/20 my-1 hidden sm:block"></div>
            </div>
            <div class="pb-6 sm:pb-7 pt-1.5">
              <h4 class="text-sm font-semibold leading-tight">{{ step.title }}</h4>
              <p class="text-xs text-white/35 mt-1 leading-relaxed">{{ step.desc }}</p>
            </div>
          </div>
        </div>
      </div>

      <div class="mt-8 sm:mt-16 text-center">
        <p class="text-white/40 text-sm sm:text-base max-w-md mx-auto leading-relaxed px-2">
          8 clear steps. No surprises. Our team walks beside you from the very first call to your grand opening day.
        </p>
        <button
          @click="handleCta"
          class="mt-4 sm:mt-6 inline-flex items-center gap-2.5 btn-gradient text-white font-bold py-3.5 px-8 sm:px-10 rounded-xl text-sm uppercase tracking-wider"
        >
          <span>Begin Step One</span>
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { useFormModal } from '../composables/useFormModal'

const route = useRoute()
const { open } = useFormModal()

function handleCta() {
  if (route.path === '/') {
    document.getElementById('inquiry')?.scrollIntoView({ behavior: 'smooth' })
  } else {
    open()
  }
}

const steps = [
  { title: 'Introductory Call', desc: 'An initial conversation to explore the franchise opportunity and answer your questions.' },
  { title: 'Complete Application', desc: 'Submit your formal franchise application for review by our team.' },
  { title: 'Review FDD', desc: 'Receive and review the Franchise Disclosure Document in detail.' },
  { title: 'Define Territory', desc: 'Identify and secure your preferred market and studio location.' },
  { title: 'Validation Calls', desc: 'Connect with existing franchise owners to hear firsthand about their experience.' },
  { title: 'Review Agreement', desc: 'Review the franchise agreement terms with your advisors and our team.' },
  { title: 'Meet the Owners', desc: 'Visit HQ and meet the founding team for a Discovery Day.' },
  { title: 'Sign Agreement', desc: 'Finalize your franchise agreement and begin your BodyROK journey.' },
]
</script>
