<script setup>
import { ref } from 'vue';
import Sidebar from '@/components/layout/Sidebar.vue';
import Header from '@/components/layout/Header.vue';
import Loader from '@/components/loader/Loader.vue';

const isSidebarOpen = ref(true);
const isLoading = ref(true); // loader akan dijalankan lebih dulu

const toggleSidebar = () => {
  isSidebarOpen.value = !isSidebarOpen.value;
};

// Simulasi loading selama 3 detik
setTimeout(() => {
  isLoading.value = false; // Setelah selesai loading, tampilkan konten utama
}, 3000); // Sesuaikan durasi loading sesuai kebutuhan
</script>

<template>
  <div class="flex h-screen">
    <!-- loader -->
    <div
      v-if="isLoading"
      class="absolute inset-0 flex items-center justify-center bg-gray-100 bg-opacity-70 z-50"
    >
      <Loader />
    </div>
    <!-- Sidebar -->
    <Sidebar :isOpen="isSidebarOpen" @toggle-sidebar="toggleSidebar" />

    <!-- Konten utama -->
    <div class="flex-1 flex flex-col transition-all duration-300"
         :class="{ 'lg:w-[calc(100%-16rem)]': isSidebarOpen, 'lg:w-full': !isSidebarOpen }">

      <!-- Header -->
      <Header @toggle-sidebar="toggleSidebar" />

      <!-- Main Content -->
      <main class="flex-1 p-5 bg-gray-100 pt-[54px]">
        <!-- 🔹 Pastikan seluruh konten di bawah header -->

        <!-- Breadcrumb -->
        <div class="mb-6 bg-white shadow-md rounded-lg p-4 ">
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

