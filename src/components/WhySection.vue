<template>
  <section class="py-14 sm:py-24 relative overflow-hidden">
    <div class="absolute inset-0 bg-gradient-to-b from-rok-black via-rok-dark/50 to-rok-black"></div>

    <div class="relative z-10 max-w-7xl mx-auto px-5 sm:px-6">
      <div class="text-center mb-10 sm:mb-16">
        <p class="text-[11px] sm:text-xs uppercase tracking-[0.3em] font-semibold text-rok-pink mb-3">The Opportunity</p>
        <h2 class="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight">
          Why <span class="gradient-text">BodyROK</span>
        </h2>
      </div>

      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <div
          v-for="(item, i) in reasons"
          :key="i"
          class="card-glow rounded-2xl p-6 sm:p-8 group"
        >
          <div class="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-rok-pink/10 flex items-center justify-center mb-4 sm:mb-5 group-hover:bg-rok-pink/20 transition-colors">
            <component :is="item.icon" class="w-5 h-5 sm:w-6 sm:h-6 text-rok-pink" />
          </div>
          <h3 class="text-base sm:text-lg font-bold mb-2">{{ item.title }}</h3>
          <p class="text-white/40 text-sm leading-relaxed">{{ item.desc }}</p>
        </div>
      </div>

      <div class="mt-10 sm:mt-16 grid sm:grid-cols-2 gap-4 sm:gap-6">
        <div class="rounded-2xl overflow-hidden">
          <img src="/images/class-action.png" alt="BodyROK class in session" class="w-full h-48 sm:h-64 object-cover" />
        </div>
        <div class="rounded-2xl overflow-hidden">
          <img src="/images/reformer-equipment.png" alt="Proprietary reformer equipment" class="w-full h-48 sm:h-64 object-cover" />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { h } from 'vue'

const ico = (d) => ({ render: () => h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24', 'stroke-width': '2' }, d.map(p => h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', d: p }))) })

const IconCurrency = ico(['M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z'])
const IconAcademic = ico(['M12 14l9-5-9-5-9 5 9 5z', 'M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z'])
const IconCog = ico(['M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z', 'M15 12a3 3 0 11-6 0 3 3 0 016 0z'])
const IconMap = ico(['M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z', 'M15 11a3 3 0 11-6 0 3 3 0 016 0z'])
const IconTag = ico(['M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z'])
const IconBolt = ico(['M13 10V3L4 14h7v7l9-11h-7z'])

const reasons = [
  { icon: IconCurrency, title: 'Recurring Revenue Membership Model', desc: 'A membership-based business with predictable monthly revenue and high lifetime customer value. Build lasting wealth through stable, recurring income streams.' },
  { icon: IconAcademic, title: 'Industry-Leading Training & Support', desc: 'Comprehensive pre-opening and ongoing training programs with dedicated, hands-on support from HQ to help you succeed from day one and beyond.' },
  { icon: IconCog, title: 'Proprietary High-Tech Reformers', desc: 'Our custom-engineered, high-tech reformer machines are proudly made in the USA and exclusive to BodyROK — a competitive moat no other studio can replicate.' },
  { icon: IconMap, title: 'Prime Territories Available', desc: 'Secure your preferred market in high-demand locations across the country. Prime territories are available now for qualified franchise partners.' },
  { icon: IconTag, title: 'Multi-Unit Discounts', desc: 'Discounted franchise fees for multi-unit opportunities. Scale your portfolio with reduced upfront investment per additional location.' },
  { icon: IconBolt, title: 'Innovative & Differentiated Workout', desc: 'A one-of-a-kind Pilates experience that stands apart from every other studio. Our proprietary method delivers results clients can\'t get anywhere else.' },
]
</script>
