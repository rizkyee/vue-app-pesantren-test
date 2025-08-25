<script setup>
defineEmits(["toggle-sidebar"]);
</script>

<template>
  <header class="bg-white drop-shadow-md p-4 flex items-center justify-between w-full relative">
    <!-- Tombol Toggle Sidebar + Search Bar -->
    <div class="flex items-center space-x-3 flex-1">
      <button @click="$emit('toggle-sidebar')" class="text-gray-600 text-2xl lg:hidden">
        ☰ <!-- Icon burger -->
      </button>
      <div class="flex items-center space-x-2 border border-gray-300 rounded-md px-3 py-1 bg-white w-full max-w-md transition-all duration-300 focus-within:border-gray-700 focus-within:ring-2 focus-within:ring-gray-400 focus-within:shadow-md">
        <i class="bi bi-search text-gray-500"></i>
        <input type="text" placeholder="Search..." class="bg-transparent outline-none text-sm w-full focus:ring-0 focus:outline-none">
      </div>

    </div>

    <!-- Kanan: Ikon & Profile -->
    <div class="flex items-center space-x-4">
      <i class="bi bi-bell text-xl text-gray-700 cursor-pointer"></i>
      <i class="bi bi-chat-left-text text-xl text-gray-700 cursor-pointer"></i>
      <div class="relative flex items-center space-x-2 cursor-pointer">
        <img
          src="https://fastly.picsum.photos/id/1/5000/3333.jpg?hmac=Asv2DU3rA_5D1xSe22xZK47WEAN0wjWeFOhzd13ujW4"
          alt="Profile"
          class="w-9 h-9 rounded-full border border-gray-300"
        />
        <span class="hidden md:block text-sm font-medium text-gray-700 min-w-max">
          Admin
        </span>
      </div>
    </div>
  </header>
</template>
