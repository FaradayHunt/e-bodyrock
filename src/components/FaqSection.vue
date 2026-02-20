<template>
  <section class="py-14 sm:py-24 relative overflow-hidden">
    <div class="absolute inset-0 bg-gradient-to-b from-rok-black via-rok-dark to-rok-black"></div>

    <div class="relative z-10 max-w-4xl mx-auto px-5 sm:px-6">
      <div class="text-center mb-10 sm:mb-16">
        <p class="text-[11px] sm:text-xs uppercase tracking-[0.3em] font-semibold text-rok-pink mb-3">Got Questions?</p>
        <h2 class="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight">
          Frequently <span class="gradient-text">Asked</span>
        </h2>
        <p class="text-white/40 text-sm sm:text-base mt-3 sm:mt-4 max-w-xl mx-auto leading-relaxed">
          Everything prospective franchise partners ask us — answered upfront.
        </p>
      </div>

      <div class="space-y-3 sm:space-y-4">
        <div
          v-for="(item, i) in faqs"
          :key="i"
          class="faq-item rounded-2xl overflow-hidden transition-all duration-300"
          :class="openIndex === i
            ? 'bg-rok-card border border-rok-pink/40 shadow-[0_0_25px_rgba(233,30,140,0.08)]'
            : 'bg-rok-card/60 border border-rok-border hover:border-white/15'"
        >
          <button
            @click="toggle(i)"
            class="w-full flex items-center justify-between gap-3 p-4 sm:p-6 text-left cursor-pointer min-h-[52px]"
          >
            <div class="flex items-center gap-2.5 sm:gap-4 min-w-0">
              <span
                class="w-7 h-7 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center shrink-0 text-[11px] sm:text-sm font-bold transition-colors duration-300"
                :class="openIndex === i
                  ? 'bg-rok-pink/20 text-rok-pink'
                  : 'bg-white/5 text-white/30'"
              >
                {{ String(i + 1).padStart(2, '0') }}
              </span>
              <span class="text-[13px] sm:text-base font-semibold leading-snug" :class="openIndex === i ? 'text-white' : 'text-white/80'">
                {{ item.q }}
              </span>
            </div>
            <div
              class="w-7 h-7 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center shrink-0 transition-all duration-300"
              :class="openIndex === i ? 'bg-rok-pink/20 rotate-45' : 'bg-white/5'"
            >
              <svg class="w-4 h-4 transition-colors duration-300" :class="openIndex === i ? 'text-rok-pink' : 'text-white/40'" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" />
              </svg>
            </div>
          </button>

          <Transition
            @before-enter="beforeEnter"
            @enter="enter"
            @before-leave="beforeLeave"
            @leave="leave"
          >
            <div v-if="openIndex === i" class="overflow-hidden">
              <div class="px-4 sm:px-6 pb-4 sm:pb-6 pt-0">
                <div class="pl-[38px] sm:pl-13">
                  <div class="h-px bg-gradient-to-r from-rok-pink/30 via-rok-purple/20 to-transparent mb-4"></div>
                  <p class="text-sm text-white/50 leading-relaxed">{{ item.a }}</p>
                </div>
              </div>
            </div>
          </Transition>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const openIndex = ref(0)

function toggle(i) {
  openIndex.value = openIndex.value === i ? -1 : i
}

function beforeEnter(el) {
  el.style.maxHeight = '0'
  el.style.opacity = '0'
}

function enter(el) {
  el.offsetHeight
  el.style.transition = 'max-height 0.35s ease-out, opacity 0.25s ease-out 0.1s'
  el.style.maxHeight = el.scrollHeight + 'px'
  el.style.opacity = '1'
}

function beforeLeave(el) {
  el.style.maxHeight = el.scrollHeight + 'px'
  el.style.opacity = '1'
}

function leave(el) {
  el.offsetHeight
  el.style.transition = 'max-height 0.3s ease-in, opacity 0.15s ease-in'
  el.style.maxHeight = '0'
  el.style.opacity = '0'
}

const faqs = [
  {
    q: 'What fitness or business experience do I need?',
    a: 'No fitness industry experience is required. We look for driven entrepreneurs with strong business acumen, leadership skills, and a passion for health and wellness. Our comprehensive training program covers everything from studio operations to instructor certification.',
  },
  {
    q: 'How long does the training program last?',
    a: 'Our initial training is a 3-week intensive program — 1 week at HQ covering business operations, marketing, and systems, followed by 2 weeks of on-site training at your studio location before grand opening. Ongoing training and support continues indefinitely.',
  },
  {
    q: 'Are territories exclusive?',
    a: 'Yes. Each franchise partner receives a protected territory based on population density and market analysis. We guarantee no other BodyROK studio will open within your defined territory, giving you a competitive advantage in your market.',
  },
  {
    q: 'Can I own multiple units?',
    a: 'Absolutely — and we encourage it. Multi-unit operators receive discounted franchise fees for each additional location. Many of our most successful partners own 2–5 studios. We offer a structured multi-unit development agreement with preferred territory selection.',
  },
  {
    q: 'What financing options are available?',
    a: 'While we don\'t offer direct financing, our franchise model is SBA-loan approved and we have relationships with franchise-friendly lenders. Our team will connect you with financing partners and help prepare your business plan to strengthen your application.',
  },
  {
    q: 'How involved do I need to be day-to-day?',
    a: 'We support both owner-operator and semi-absentee models. Owner-operators typically see stronger early results, but our systems are built for scalability. Many partners transition to a semi-absentee role within 12–18 months by hiring a studio manager.',
  },
  {
    q: 'What ongoing royalties and fees should I expect?',
    a: 'Our royalty structure is competitive within the boutique fitness industry — 6% of gross revenue with a 2% brand fund contribution. These fees cover ongoing support, technology platforms, national marketing, and continuous brand development.',
  },
  {
    q: 'How long does it take to open a studio?',
    a: 'From signing the franchise agreement to grand opening, the average timeline is 6–9 months. This includes site selection (6–10 weeks), lease negotiation, buildout (8–12 weeks), equipment installation, staff hiring, pre-sale marketing, and training.',
  },
  {
    q: 'What makes BodyROK different from other Pilates franchises?',
    a: 'Three things: our proprietary high-tech reformer machines (made in the USA and exclusive to BodyROK), our data-driven membership model with 98% retention rates, and our tech-forward approach to studio management and member experience. No other franchise offers this combination.',
  },
  {
    q: 'What kind of ongoing support does HQ provide?',
    a: 'Dedicated franchise business coach, quarterly performance reviews, national and local marketing support, technology and booking platform, instructor recruitment assistance, continuing education programs, annual franchise conference, and 24/7 operational support hotline.',
  },
]
</script>
