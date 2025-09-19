<template>
  <section id="home" class="flex items-center justify-center relative overflow-hidden bg-gray-900 py-10 min-h-screen">
    <!-- Animated Background Particles -->
    <div class="absolute" >
      <!-- Cyan floating circle -->
      <div class="absolute top-20 left-72 w-72 h-72 bg-cyan-400/20 rounded-full blur-3xl animate-float ">
      </div>

      <!-- Purple floating circle with delay -->
      <div class="absolute bottom-20 right-72 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl animate-float "
        style="animation-delay:1s">
      </div>

      <!-- Pink bouncing circle in center -->
      <div
        class="absolute top-1/2 left-1/2 w-80 h-80 bg-pink-400/10 rounded-full blur-3xl animate-bounce-slow -translate-x-1/2 -translate-y-1/2 animate-orbit-slow">
      </div>
    </div>

    <div class="container mx-auto px-6 text-center relative z-10 animate-fade-in-up ">
      <!-- Title -->
      <h1 class="text-6xl md:text-8xl font-bold mb-6" data-aos="fade-up" data-aos-duration="1500">
        <span class="block text-foreground text-white">ສະບາຍດີ, ຂ້ອຍແມ່ນ</span>
        <span class="block bg-gradient-to-l from-[#00dd82] to-[#5d00ff] bg-clip-text text-transparent mt-2 ">AOY
          STUDIO</span>
      </h1>
      
      <!-- Typing Effect -->
      <div class="h-16 mb-8" data-aos="fade-up" data-aos-duration="1500">
        <p class="text-2xl md:text-3xl text-muted-foreground">
          <span class="font-bold text-4xl bg-gradient-to-r from-[#00dd82] to-[#5d00ff] bg-clip-text text-transparent">{{
            displayText
          }}</span>
          <span class="font-thin bg-gradient-to-r from-[#00dd82] to-[#5d00ff] bg-clip-text text-transparent">|</span>
        </p>
      </div>

      <!-- Description -->
      <p class="text-lg md:text-2xl text-muted-foreground max-w-5xl mx-auto mb-12 leading-relaxed text-white " data-aos="fade-up" data-aos-duration="1500">
        Crafting digital experiences with clean code, beautiful design, and seamless user interactions.
        Passionate about turning ideas into reality through innovative web solutions.<br />
        ກາຍປະສົມປະສານລະຫວ່າງ Clean Code ແລະ ດີຈີຕອລ, ການອອກແບບທີ່ສວຍງາມ, ແລະ ການໂຕ້ຕອບຂອງຜູ້ໃຊ້ແບບບໍ່ມີຮອຍຕໍ່.
        ມີຄວາມຄິດໃນນການປ່ຽນຄວາມຄິດໄປສູ່ຄວາມເປັນຈິງໂດຍຜ່ານວິທີແກ້ໄຂເວັບທີ່ສ້າງສັນ.
      </p>

      <!-- Buttons -->
      <div class="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
        <button class="bg-gradient-to-r from-[#00dd82] to-[#5d00ff] bg-transparent rounded-4xl px-6 py-3 text-white font-semibold 
          hover:shadow-[0_0_25px_#00dd82] transition duration-700" data-aos="fade-right" data-aos-duration="1500">
          View My Work
        </button>
        <button class="border border-[#00dd82] rounded-4xl px-6 py-3 text-white font-semibold
          hover:shadow-[0_0_25px_#00dd82] transition duration-700" data-aos="fade-left" data-aos-duration="1500">
          Download CV
        </button>
      </div>
      <!-- Social Links -->
      <SocialLink />
    </div>

  </section>
</template>

<script setup>
import SocialLink from '~/components/SocialLink.vue'
import { ref, watchEffect, onMounted, onUnmounted } from 'vue'


const inView = ref(false)
const sectionRef = ref(null)

const displayText = ref('')
const currentIndex = ref(0)
const roles = ["ນັກພັດທະນາ Full Stack", "ນັກອອກແບບ UI/UX", "ນັກພັດທະນາ Mobile Application", "ນັກແກ້ໄຂບັນຫາ", "ນັກຄິດ"]
watchEffect((onCleanup) => {
  const currentRole = roles[currentIndex.value]
  if (displayText.value.length < currentRole.length) {
    const timer = setTimeout(() => {
      displayText.value = currentRole.slice(0, displayText.value.length + 1)
    }, 100)
    onCleanup(() => clearTimeout(timer))
  } else {
    const timer = setTimeout(() => {
      displayText.value = ''
      currentIndex.value = (currentIndex.value + 1) % roles.length
    }, 2000)
    onCleanup(() => clearTimeout(timer))
  }
})

onMounted(() => {
  const observer = new IntersectionObserver(([entry]) => {
    inView.value = entry.isIntersecting
  }, { threshold: 0.2 })
  if (sectionRef.value) {
    observer.observe(sectionRef.value)
  }
  onUnmounted(() => {
    if (sectionRef.value) observer.unobserve(sectionRef.value)
  })
})


</script>

<style scoped></style>