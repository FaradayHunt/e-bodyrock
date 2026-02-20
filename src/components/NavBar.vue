<script setup>
import { ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useFormModal } from '../composables/useFormModal'

const mobileOpen = ref(false)
const route = useRoute()
const { open } = useFormModal()

function handleGetStarted() {
  mobileOpen.value = false
  if (route.path === '/') {
    document.getElementById('inquiry')?.scrollIntoView({ behavior: 'smooth' })
  } else {
    open()
  }
}
</script>

<template>
  <nav class="fixed top-0 left-0 right-0 z-50 bg-rok-black/90 backdrop-blur-md border-b border-white/5">
    <div class="max-w-7xl mx-auto px-5 sm:px-6 h-16 sm:h-20 flex items-center justify-between">
      <RouterLink to="/" class="flex items-center gap-2">
        <span class="text-xl sm:text-2xl font-black tracking-tight">
          BODY<span class="gradient-text">ROK</span>
        </span>
        <span class="text-[10px] uppercase tracking-[0.25em] text-white/40 hidden sm:block">Franchise</span>
      </RouterLink>

      <div class="hidden md:flex items-center gap-8">
        <RouterLink to="/" class="text-sm font-medium text-white/70 hover:text-white transition-colors">Home</RouterLink>
        <RouterLink to="/testimonials" class="text-sm font-medium text-white/70 hover:text-white transition-colors">Testimonials</RouterLink>
        <button @click="handleGetStarted" class="btn-gradient text-sm font-semibold px-6 py-2.5 rounded-full text-white">
          Get Started
        </button>
      </div>

      <button
        class="md:hidden text-white/70 hover:text-white p-2 -mr-2 min-w-[44px] min-h-[44px] flex items-center justify-center"
        @click="mobileOpen = !mobileOpen"
        aria-label="Toggle menu"
      >
        <svg v-if="!mobileOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
        <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>

    <Transition
      enter-active-class="transition-all duration-200 ease-out"
      leave-active-class="transition-all duration-150 ease-in"
      enter-from-class="opacity-0 -translate-y-2"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div v-if="mobileOpen" class="md:hidden bg-rok-dark border-b border-white/5 px-5 py-4 space-y-1">
        <RouterLink to="/" class="block text-white/70 hover:text-white py-3 text-base" @click="mobileOpen = false">Home</RouterLink>
        <RouterLink to="/testimonials" class="block text-white/70 hover:text-white py-3 text-base" @click="mobileOpen = false">Testimonials</RouterLink>
        <button @click="handleGetStarted" class="btn-gradient block w-full text-center text-sm font-semibold px-6 py-3 rounded-full text-white mt-3">
          Get Started
        </button>
      </div>
    </Transition>
  </nav>
</template>
