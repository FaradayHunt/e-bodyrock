<template>
  <section class="py-14 sm:py-24 relative overflow-hidden">
    <div class="absolute inset-0 bg-gradient-to-b from-rok-black via-rok-dark to-rok-black"></div>

    <div class="relative z-10 max-w-7xl mx-auto px-5 sm:px-6">
      <div class="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div>
          <p class="text-[11px] sm:text-xs uppercase tracking-[0.3em] font-semibold text-rok-pink mb-3">Investment</p>
          <h2 class="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight">
            Capital & <span class="gradient-text">Requirements</span>
          </h2>
          <p class="text-white/40 text-sm mt-3 sm:mt-4 leading-relaxed max-w-lg">
            We're looking for passionate operators who share our vision for premium Pilates. Here's what you need to get started.
          </p>

          <div class="mt-6 sm:mt-8 rounded-2xl overflow-hidden hidden sm:block">
            <img src="/images/studio-exterior.png" alt="BodyROK studio exterior" class="w-full h-44 sm:h-56 object-cover" />
          </div>
        </div>

        <div class="space-y-4 sm:space-y-5">
          <div
            v-for="(item, i) in requirements"
            :key="i"
            class="card-glow rounded-2xl p-5 sm:p-6 flex items-start gap-4 sm:gap-5"
          >
            <div class="w-10 h-10 sm:w-14 sm:h-14 rounded-xl bg-rok-pink/10 flex items-center justify-center shrink-0">
              <span class="text-sm sm:text-xl font-black gradient-text">{{ item.icon }}</span>
            </div>
            <div class="min-w-0">
              <h4 class="text-xs sm:text-sm font-bold">{{ item.label }}</h4>
              <p class="text-lg sm:text-2xl font-black mt-0.5 sm:mt-1">{{ item.value }}</p>
              <p class="text-white/35 text-[11px] sm:text-xs mt-1">{{ item.note }}</p>
            </div>
          </div>

          <div class="rounded-2xl p-5 sm:p-6 bg-white/[0.02] border border-white/[0.04]">
            <p class="text-[11px] sm:text-xs text-white/30 leading-relaxed">
              <span class="text-white/40">Disclaimer:</span> These figures are estimates. Actual costs may vary by market. See our Franchise Disclosure Document (FDD) for complete financial details. This is not an offer to sell a franchise.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const requirements = [
  { icon: '$', label: 'Franchise Fee', value: '$49,500', note: 'Per unit — discounts available for multi-unit agreements' },
  { icon: '$$', label: 'Total Initial Investment', value: '$350K – $550K', note: 'Includes build-out, equipment, signage, and working capital' },
  { icon: 'NW', label: 'Minimum Net Worth', value: '$1,000,000', note: 'Individual or combined household net worth' },
  { icon: 'LC', label: 'Liquid Capital Required', value: '$250,000+', note: 'Cash or cash-equivalent assets readily available' },
]
</script>
