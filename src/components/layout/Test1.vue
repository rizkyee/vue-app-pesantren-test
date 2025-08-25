<script setup>
defineProps({ isSidebarOpen: Boolean });
const emit = defineEmits(['toggle-sidebar']);

const toggleSidebar = () => {
  emit('toggle-sidebar');
};
</script>

<template>
  <header
    class="bg-white shadow-md fixed w-full max-w-full flex items-center justify-between px-4 sm:px-6 py-4 transition-all duration-300 overflow-hidden"
    :class="{ 'lg:pl-64': isSidebarOpen }"
  >
    <!-- Bagian Kiri (Tombol Sidebar & Search) -->
    <div class="flex items-center gap-x-2 sm:gap-x-4 flex-nowrap w-full lg:w-auto">
      <!-- Tombol Sidebar -->
      <button @click="toggleSidebar" class="text-gray-600 text-2xl lg:hidden">
        <i class="bi bi-list"></i>
      </button>

      <!-- Search Input -->
      <div class="relative w-32 sm:w-48 md:w-64 lg:w-80">
        <input
          type="text"
          placeholder="Cari sesuatu..."
          class="w-full pl-10 pr-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
        />
        <i class="bi bi-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg"></i>
      </div>
    </div>

    <!-- Bagian Kanan (Ikon & Profile) -->
    <div class="flex items-center gap-x-4 flex-shrink-0 lg:ml-auto">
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




<script setup>
import { ref } from 'vue';
import Sidebar from '@/components/layout/Sidebar.vue';
import Header from '@/components/layout/Header.vue';
import Loader from '@/components/loader/Loader.vue';

const isSidebarOpen = ref(true);
const isLoading = ref(true);

const toggleSidebar = () => {
  isSidebarOpen.value = !isSidebarOpen.value;
};

// Simulasi loading selama 3 detik
setTimeout(() => {
  isLoading.value = false;
}, 3000);
</script>

<template>
  <div class="flex h-screen">
    <!-- Loader -->
    <div
      v-if="isLoading"
      class="absolute inset-0 flex items-center justify-center bg-gray-100 bg-opacity-70 z-50"
    >
      <Loader />
    </div>

    <!-- Sidebar -->
    <Sidebar :isOpen="isSidebarOpen" @toggle-sidebar="toggleSidebar" />

    <!-- Konten utama -->
    <div class="flex flex-col flex-1 transition-all duration-300"
         :class="{ 'lg:ml-64': isSidebarOpen, 'ml-0': !isSidebarOpen }">

      <!-- Header -->
      <Header @toggle-sidebar="toggleSidebar" />

      <!-- Main Content -->
      <main class="flex-1 p-5 bg-gray-100 pt-[54px]">
        <!-- Breadcrumb -->
        <div class="mb-6 bg-white shadow-md rounded-lg p-4 mt-[54px]">
          <h1 class="text-2xl font-semibold text-gray-800">Dashboard</h1>
          <nav class="mt-2">
            <ol class="flex text-gray-600 space-x-2">
              <li>
                <a href="index.html" class="hover:text-teal-500 font-medium">Home</a>
              </li>
              <li>/</li>
              <li class="text-gray-500">Dashboard</li>
            </ol>
          </nav>
        </div>

        <!-- Slot untuk konten utama -->
        <slot />
      </main>

    </div>
  </div>
</template>
