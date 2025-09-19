<template>
    <header class="bg-gray-900 fixed w-full z-100 ">
        <nav class="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8" aria-label="Global">
            <div class="flex lg:flex-1">
                <a href="#" class="-m-1.5 p-1.5">
                    <img class="h-10 w-auto" :src=favicon alt="" />
                </a>
            </div>
            <div class="flex lg:hidden">
                <button type="button"
                    class="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-400"
                    @click="mobileMenuOpen = true">
                    <Bars3Icon class="size-6" aria-hidden="true" />
                </button>
            </div>
            <div class="hidden lg:flex lg:gap-x-3">
                <a v-for="item in navItems" :href="item.href" :key="item.href"
                    class="px-5 py-2  font-semibold text-gray-400 hover:text-white text-xl hover:bg-[#00dd82] rounded-4xl  hover:shadow-[0_0_25px_#00dd82] transition duration-500">
                    {{ item.label }}
                </a>
            </div>
            <div class=" hidden lg:flex lg:flex-1 lg:justify-end">
                <a href="#" class=" font-semibold text-white border border-[#00dd82] px-5 py-2 
          rounded-4xl  hover:shadow-[0_0_25px_#00dd82]
          transition duration-500">
                    Let's talk <span>&rarr;</span>
                </a>
            </div>
        </nav>

    </header>
</template>

<script setup>
import { ref } from 'vue'
import favicon from '~/public/favicon.ico'
import { Bars3Icon } from '@heroicons/vue/24/outline'
defineProps({
  favicon: String
})

const navItems = [
    { href: "#home", label: "ໜ້າຫຼັກ" },
    { href: "#about", label: "ກ່ຽວກັບຂ້ອຍ" },
    { href: "#projects", label: "ໂຄງການຜ່ານມາ" },
    { href: "#skills", label: "ທັກສະ" },
    { href: "#contact", label: "ຕິດຕໍ່" },
];

const mobileMenuOpen = ref(false)
</script>