<script setup>
import { ref, watch, onUnmounted } from 'vue'
import { useFormModal } from '../composables/useFormModal'

const { isOpen, close } = useFormModal()

const form = ref({ name: '', email: '', phone: '', location: '', netWorth: '' })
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

function handleClose() {
  close()
  setTimeout(() => {
    submitted.value = false
    form.value = { name: '', email: '', phone: '', location: '', netWorth: '' }
  }, 300)
}

function onBackdrop(e) {
  if (e.target === e.currentTarget) handleClose()
}

function onKeydown(e) {
  if (e.key === 'Escape') handleClose()
}

watch(isOpen, (val) => {
  if (val) {
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKeydown)
  } else {
    document.body.style.overflow = ''
    document.removeEventListener('keydown', onKeydown)
  }
})

onUnmounted(() => {
  document.body.style.overflow = ''
  document.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition-opacity duration-200 ease-out"
      leave-active-class="transition-opacity duration-150 ease-in"
      enter-from-class="opacity-0"
      leave-to-class="opacity-0"
    >
      <div
        v-if="isOpen"
        class="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
        @click="onBackdrop"
      >
        <div class="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>

        <Transition
          enter-active-class="transition-all duration-200 ease-out"
          leave-active-class="transition-all duration-150 ease-in"
          enter-from-class="opacity-0 scale-95 translate-y-4"
          leave-to-class="opacity-0 scale-95 translate-y-4"
          appear
        >
          <div
            v-if="isOpen"
            class="relative w-full max-w-md card-glow rounded-2xl p-6 sm:p-8 bg-rok-card/95 backdrop-blur-md max-h-[90dvh] overflow-y-auto"
          >
            <button
              @click="handleClose"
              class="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/50 hover:text-white transition-colors"
              aria-label="Close"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div v-if="!submitted">
              <h2 class="text-lg sm:text-xl font-bold mb-1 pr-8">Start Your Franchise Journey</h2>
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
              <button @click="handleClose" class="btn-gradient text-white text-sm font-semibold px-8 py-2.5 rounded-full mt-6">
                Close
              </button>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>
