<script setup>
import { useFormModal } from '../composables/useFormModal'

const { open } = useFormModal()
</script>

<template>
  <section class="py-14 sm:py-20 relative overflow-hidden">
    <div class="absolute inset-0 bg-gradient-to-r from-rok-pink/20 via-rok-purple/20 to-rok-pink/20"></div>
    <div class="absolute inset-0 bg-rok-black/80"></div>

    <div class="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
      <h2 class="text-xl sm:text-3xl lg:text-4xl font-black tracking-tight">
        Ready to <span class="gradient-text">Own Your Studio</span>?
      </h2>
      <p class="text-white/40 text-sm mt-3 sm:mt-4 max-w-lg mx-auto leading-relaxed">
        Take the first step toward owning a BodyROK franchise. Our team is ready to guide you through every step of the process.
      </p>
      <button
        @click="open"
        class="inline-block btn-gradient text-white font-bold py-3.5 px-8 sm:px-10 rounded-full text-sm uppercase tracking-wider mt-5 sm:mt-8"
      >
        Start Your Application
      </button>
    </div>
  </section>
</template>
