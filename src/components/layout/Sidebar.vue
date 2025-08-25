<script setup>
import { ref } from 'vue';

defineProps({ isOpen: Boolean });
const isDropdownOpen = ref(false);

const toggleDropdown = () => {
  isDropdownOpen.value = !isDropdownOpen.value;
};
</script>

<template>
  <aside
    class="bg-white shadow-lg w-72 transition-all duration-300 p-5 flex flex-col fixed inset-y-0 z-40 lg:relative border-gray-200"
    :class="{ '-translate-x-full': !isOpen, 'translate-x-0': isOpen, 'lg:translate-x-0': true }"
  >
    <!-- Sidebar Header -->
    <div class="flex items-center justify-between mb-6 border-b pb-3">
      <h2 class="text-xl font-semibold text-gray-700 tracking-wide">Admin Panel</h2>
      <button @click="$emit('toggle-sidebar')" class="lg:hidden text-gray-500 hover:text-red-500 transition">
        <i class="bi bi-x-lg text-2xl"></i>
      </button>
    </div>

    <!-- Navigasi -->
    <nav class="flex-1">
      <ul class="space-y-4">
        <li>
          <a href="#" class="flex items-center gap-3 p-3 text-gray-700 rounded-lg transition hover:bg-gray-100">
            <i class="bi bi-house-door-fill text-lg text-teal-500"></i>
            <span class="text-sm font-medium">Dashboard</span>
          </a>
        </li>

        <li class="relative">
          <button @click="toggleDropdown" class="flex items-center gap-3 w-full p-3 text-gray-700 rounded-lg transition hover:bg-gray-100">
            <i class="bi bi-people-fill text-lg text-teal-500"></i>
            <span class="text-sm font-medium">Santri</span>
            <i class="bi bi-chevron-down ml-auto text-sm transition-transform" :class="{ 'rotate-180': isDropdownOpen }"></i>
          </button>
          <ul v-if="isDropdownOpen" class="ml-8 mt-2 space-y-2">
            <li>
              <a href="#" class="block p-2 text-gray-700 rounded-md text-xs hover:bg-gray-100">➕ Tambah Santri</a>
            </li>
          </ul>
        </li>

        <li>
          <a href="#" class="flex items-center gap-3 p-3 text-gray-700 rounded-lg transition hover:bg-gray-100">
            <i class="bi bi-person-badge text-lg text-teal-500"></i>
            <span class="text-sm font-medium">Pendidik</span>
          </a>
        </li>

        <li>
          <a href="#" class="flex items-center gap-3 p-3 text-gray-700 rounded-lg transition hover:bg-gray-100">
            <i class="bi bi-journal-bookmark-fill text-lg text-teal-500"></i>
            <span class="text-sm font-medium">Katalog Kitab</span>
          </a>
        </li>

        <li>
          <a href="#" class="flex items-center gap-3 p-3 text-gray-700 rounded-lg transition hover:bg-gray-100">
            <i class="bi bi-calendar-event text-lg text-teal-500"></i>
            <span class="text-sm font-medium">Jadwal Diniyah</span>
          </a>
        </li>

        <li>
          <a href="#" class="flex items-center gap-3 p-3 text-gray-700 rounded-lg transition hover:bg-gray-100">
            <i class="bi bi-clipboard-check text-lg text-teal-500"></i>
            <span class="text-sm font-medium">Rekapitulasi Mengajar</span>
          </a>
        </li>

        <li>
          <a href="#" class="flex items-center gap-3 p-3 text-gray-700 rounded-lg transition hover:bg-gray-100">
            <i class="bi bi-person-gear text-lg text-teal-500"></i>
            <span class="text-sm font-medium">Users</span>
          </a>
        </li>
      </ul>
    </nav>

    <!-- Footer -->
    <div class="mt-8 text-center text-gray-500 text-xs">
      <p>&copy; 2025 Admin Panel</p>
    </div>
  </aside>
</template>
