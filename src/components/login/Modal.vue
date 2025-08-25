<template>
  <div class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
    <div
      class="bg-white p-6 rounded-xl shadow-xl w-80 text-center"
      :class="{
        'border border-red-500': type === 'error',
        'border border-green-500': type === 'success',
      }"
    >
      <h3
        class="text-lg font-semibold"
        :class="{ 'text-red-600': type === 'error', 'text-green-600': type === 'success' }"
      >
        {{ title }}
      </h3>
      <p class="text-gray-700 mt-2" v-html="message"></p>
      <button
        @click="$emit('close')"
        class="mt-4 px-4 py-2 rounded-lg transition duration-300"
        :class="{
          'bg-red-500 text-white hover:bg-red-600': type === 'error',
          'bg-green-500 text-white hover:bg-green-600': type === 'success',
        }"
      >
        Tutup
      </button>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    title: {
      type: String,
      required: true, // Judul modal (contoh: "login Gagal" atau "Berhasil")
    },
    message: {
      type: String, // Menyimpan pesan untuk ditampilkan
      required: true,
    },
    type: {
      type: String, // Jenis modal: 'error' atau 'success'
      default: 'error',
    },
  },
};
</script>
