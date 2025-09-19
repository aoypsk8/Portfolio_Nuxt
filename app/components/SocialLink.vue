<template>
    <div class="flex justify-center gap-6 mt-8" data-aos="zoom-out" data-aos-duration="1500">
        <!-- GitHub -->
        <a v-for="item in navItems" :href="item.href" target="_blank" class="rounded-full border border-white text-white  hover:border-[#00dd82] bg-white/9  
            transition-all duration-500 hover:bg-[#00dd82] hover:text-gray-900 
            hover:scale-110 hover:shadow-[0_0_20px_#00dd82] p-3 ">
            <!-- Render dynamic icon -->
            <component :is="item.label" class="w-8 h-8" />
        </a>
    </div>
</template>
<script setup>
import { LucideGithub, Linkedin, AtSign } from 'lucide-vue-next';

const navItems = [
    { href: "https://github.com/aoypsk8", label: LucideGithub },
    { href: "https://github.com/aoypsk8", label: Linkedin },
    { href: "https://github.com/aoypsk8", label: AtSign },
];

</script>