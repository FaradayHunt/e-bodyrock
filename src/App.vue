<script setup>
import NavBar from './components/NavBar.vue'
import FooterSection from './components/FooterSection.vue'
import FormModal from './components/FormModal.vue'
</script>

<template>
  <div class="min-h-screen bg-rok-black">
    <NavBar />
    <main>
      <RouterView />
    </main>
    <FooterSection />
    <FormModal />
  </div>
</template>
