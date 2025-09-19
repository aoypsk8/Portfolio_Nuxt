<template>
    <footer class="  shadow-sm dark:bg-gray-900  font-semibold text-white">
        <div class="w-full max-w-screen-xl mx-auto p-4 md:py-8">
            <div class="sm:flex sm:items-center sm:justify-between">
                <a href="" class="flex items-center mb-4 sm:mb-0 space-x-3 rtl:space-x-reverse">
                    <img :src=favicon class="h-8" alt="Flowbite Logo" />
                </a>
                <ul
                    class="flex flex-wrap items-center mb-6 text-lg font-medium text-gray-500 sm:mb-0 dark:text-gray-400">
                    <li v-for="value in navItems" :key="value.href">
                        <a :href="value.href" class="hover:underline me-4 md:me-6">{{ value.label }}</a>
                    </li>
                </ul>
            </div>
            <hr class="my-6 border-gray-200 sm:mx-auto dark:border-gray-700 lg:my-8" />
            <span class="block text-sm text-gray-500 sm:text-center dark:text-gray-400">© 2025 <a href=""
                    class="hover:underline">AOY PHONGSAKOUN™</a>. All Rights Reserved.</span>
        </div>
    </footer>
</template>

<script setup>
import favicon from '~/public/favicon.ico'
defineProps({
    favicon: String
})

const navItems = [
    { href: "#", label: "ກ່ຽວກັບ" },
    { href: "#", label: "ນະໂຍບາຍສ່ວນຕົວ" },
    { href: "#", label: "ໃບອະນຸຍາດ" },
    { href: "#", label: "ຂໍ້ມູນຕິດຕໍ່" },
];


</script>