<template>
  <section class="py-14 sm:py-24 relative overflow-hidden">
    <div class="absolute inset-0 bg-gradient-to-b from-rok-black via-rok-dark/50 to-rok-black"></div>

    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <div class="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-rok-pink/[0.03] blur-3xl"></div>
      <div class="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full bg-rok-purple/[0.03] blur-3xl"></div>
    </div>

    <div class="relative z-10 max-w-7xl mx-auto px-5 sm:px-6">
      <div class="text-center mb-10 sm:mb-16">
        <p class="text-[11px] sm:text-xs uppercase tracking-[0.3em] font-semibold text-rok-pink mb-3">Performance</p>
        <h2 class="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight">
          By the <span class="gradient-text">Numbers</span>
        </h2>
        <p class="text-white/40 text-sm sm:text-base mt-3 sm:mt-4 max-w-2xl mx-auto leading-relaxed">
          Real performance data from our franchise network. The numbers speak louder than promises.
        </p>
      </div>

      <div class="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-5">
        <div
          v-for="(stat, i) in stats"
          :key="i"
          ref="statCards"
          class="stat-card group relative rounded-2xl p-4 sm:p-7 text-center overflow-hidden"
        >
          <div class="absolute inset-0 bg-rok-card border border-rok-border rounded-2xl transition-all duration-300 group-hover:border-rok-pink/50 group-hover:shadow-[0_0_30px_rgba(233,30,140,0.12)]"></div>

          <div class="relative z-10">
            <div
              class="w-9 h-9 sm:w-12 sm:h-12 rounded-xl mx-auto mb-2.5 sm:mb-4 flex items-center justify-center transition-colors duration-300"
              :class="stat.iconBg"
            >
              <component :is="stat.icon" class="w-4 h-4 sm:w-6 sm:h-6" :class="stat.iconColor" />
            </div>

            <p class="text-xl sm:text-4xl lg:text-[2.75rem] font-black tracking-tight leading-none">
              <span v-if="stat.prefix" class="text-sm sm:text-2xl font-bold text-white/60">{{ stat.prefix }}</span>
              <span class="gradient-text">{{ animatedValues[i] }}</span>
              <span v-if="stat.suffix" class="text-sm sm:text-2xl font-bold text-white/60">{{ stat.suffix }}</span>
            </p>

            <p class="text-[11px] sm:text-sm font-bold mt-1.5 sm:mt-3 text-white/90">{{ stat.label }}</p>
            <p class="text-[10px] sm:text-xs text-white/35 mt-0.5 leading-relaxed hidden sm:block">{{ stat.sub }}</p>
          </div>
        </div>
      </div>

      <div class="mt-4 sm:mt-10 grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-5">
        <div
          v-for="(metric, i) in metrics"
          :key="i"
          class="card-glow rounded-2xl p-4 sm:p-6 flex items-center sm:items-start gap-3 sm:gap-4 group"
        >
          <div class="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-rok-purple/10 flex items-center justify-center shrink-0 group-hover:bg-rok-purple/20 transition-colors">
            <component :is="metric.icon" class="w-4 h-4 sm:w-5 sm:h-5 text-rok-purple" />
          </div>
          <div class="min-w-0">
            <p class="text-base sm:text-xl font-black gradient-text">{{ metric.value }}</p>
            <p class="text-[11px] sm:text-sm font-semibold text-white/80 mt-0.5">{{ metric.label }}</p>
            <p class="text-[10px] sm:text-[11px] text-white/35 mt-0.5 leading-relaxed">{{ metric.sub }}</p>
          </div>
        </div>
      </div>

      <div class="mt-5 sm:mt-8 rounded-2xl p-5 sm:p-6 bg-white/[0.02] border border-white/[0.04]">
        <p class="text-[11px] sm:text-xs text-white/30 leading-relaxed text-center">
          <span class="text-white/40">Disclaimer:</span> These figures represent averages across our franchise network and are for illustrative purposes only. Individual results may vary. See our Franchise Disclosure Document (FDD) Item 19 for complete financial performance representations.
        </p>
      </div>

      <div class="mt-8 sm:mt-14 text-center">
        <p class="text-white/40 text-sm sm:text-base max-w-lg mx-auto leading-relaxed px-2">
          Strong unit economics, proven retention, and a model built for long-term wealth. See how these numbers translate to your market.
        </p>
        <button
          @click="handleCta"
          class="mt-4 sm:mt-6 inline-flex items-center gap-2.5 btn-gradient text-white font-bold py-3.5 px-8 sm:px-10 rounded-xl text-sm uppercase tracking-wider"
        >
          <span>Request Full FDD</span>
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, h } from 'vue'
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

const ico = (d) => ({
  render: () => h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24', 'stroke-width': '2' },
    d.map(p => h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', d: p })))
})

const IconTrending = ico(['M13 7h8m0 0v8m0-8l-8 8-4-4-6 6'])
const IconUsers = ico(['M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z'])
const IconClock = ico(['M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z'])
const IconChart = ico(['M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z'])
const IconRefresh = ico(['M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15'])
const IconHeart = ico(['M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z'])
const IconCurrency = ico(['M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z'])

const stats = [
  {
    icon: IconTrending,
    iconBg: 'bg-rok-pink/10 group-hover:bg-rok-pink/20',
    iconColor: 'text-rok-pink',
    target: 85,
    prefix: '$',
    suffix: 'K',
    label: 'Avg. Monthly Revenue',
    sub: 'Per mature studio (12+ months)',
    format: 'number',
  },
  {
    icon: IconUsers,
    iconBg: 'bg-rok-purple/10 group-hover:bg-rok-purple/20',
    iconColor: 'text-rok-purple',
    target: 340,
    prefix: '',
    suffix: '+',
    label: 'Avg. Active Members',
    sub: 'Per studio location',
    format: 'number',
  },
  {
    icon: IconClock,
    iconBg: 'bg-rok-pink/10 group-hover:bg-rok-pink/20',
    iconColor: 'text-rok-pink',
    target: 14,
    prefix: '',
    suffix: ' mo',
    label: 'Break-Even Timeline',
    sub: 'Average across all locations',
    format: 'number',
  },
  {
    icon: IconChart,
    iconBg: 'bg-rok-purple/10 group-hover:bg-rok-purple/20',
    iconColor: 'text-rok-purple',
    target: 35,
    prefix: '',
    suffix: '%',
    label: 'Avg. EBITDA Margin',
    sub: 'For studios open 18+ months',
    format: 'number',
  },
]

const metrics = [
  {
    icon: IconRefresh,
    value: '4.2x',
    label: 'Revenue-to-Investment Ratio',
    sub: 'Annual revenue vs. total initial investment',
  },
  {
    icon: IconHeart,
    value: '72',
    label: 'Net Promoter Score',
    sub: 'Member satisfaction benchmark (industry avg: 44)',
  },
  {
    icon: IconCurrency,
    value: '$1,850',
    label: 'Avg. Lifetime Member Value',
    sub: 'Based on 22-month average retention',
  },
]

const animatedValues = ref(stats.map(() => '0'))
let hasAnimated = false

function animateCounters() {
  if (hasAnimated) return
  hasAnimated = true

  stats.forEach((stat, i) => {
    const duration = 1600
    const steps = 50
    const stepTime = duration / steps
    let current = 0
    const increment = stat.target / steps

    const timer = setInterval(() => {
      current += increment
      if (current >= stat.target) {
        current = stat.target
        clearInterval(timer)
      }
      animatedValues.value[i] = Math.round(current).toLocaleString()
    }, stepTime)
  })
}

onMounted(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        animateCounters()
        observer.disconnect()
      }
    },
    { threshold: 0.2 }
  )

  const section = document.querySelector('.stat-card')
  if (section) observer.observe(section)
})
</script>
