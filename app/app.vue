<template>
  <div>
    <NuxtRouteAnnouncer />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>

</template>
<script setup>
import AOS from "aos"
import "aos/dist/aos.css"
onMounted(() => {
  AOS.init()
})
useHead({
  link: [
    {
      rel: "stylesheet",
      href: "https://fonts.googleapis.com/css2?family=Bitcount+Grid+Double:wght@400;700&display=swap"
    }
  ]
})
</script>