<script>
import { ref } from "vue";

export default {
  name: "ResetPasswordForm",
  props: {
    isLoading: {
      type: Boolean,
      required: true,
    },
  },
  emits: ["submit"],
  setup(props, { emit }) {
    const nameInput = ref("");
    const newPasswordInput = ref("");
    const confirmPasswordInput = ref("");
    const errors = ref({ name: "", newPassword: "", confirmPassword: "" });

    const validateForm = () => {
      errors.value = { name: "", newPassword: "", confirmPassword: "" };

      // Validasi nama pengguna
      if (!nameInput.value.trim()) {
        errors.value.name = "Nama tidak boleh kosong!";
      } else if (nameInput.value.length < 3) {
        errors.value.name = "Nama harus minimal 3 karakter.";
      }

      // Validasi password baru
      if (!newPasswordInput.value.trim()) {
        errors.value.newPassword = "Password baru tidak boleh kosong!";
      } else if (newPasswordInput.value.length < 6) {
        errors.value.newPassword = "Password baru harus minimal 6 karakter.";
      }

      // Validasi konfirmasi password
      if (newPasswordInput.value !== confirmPasswordInput.value) {
        errors.value.confirmPassword = "Konfirmasi password tidak cocok!";
      }

      // Return true jika tidak ada error
      return (
        !errors.value.name &&
        !errors.value.newPassword &&
        !errors.value.confirmPassword
      );
    };

    const handleSubmit = () => {
      if (validateForm()) {
        emit("submit", {
          name: nameInput.value,
          newPassword: newPasswordInput.value,
          confirmPassword: confirmPasswordInput.value,
        });
      }
    };

    return {
      nameInput,
      newPasswordInput,
      confirmPasswordInput,
      errors,
      handleSubmit,
    };
  },
};
</script>

<template>
  <form @submit.prevent="handleSubmit">
    <div class="mb-4">
      <label for="name" class="block text-sm font-medium text-gray-700">
        Nama Pengguna
      </label>
      <input
        id="name"
        type="text"
        v-model="nameInput"
        class="mt-1 block w-full px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500"
        :class="{ 'border-red-500': errors.name }"
      />
      <p v-if="errors.name" class="text-sm text-red-500 mt-1">{{ errors.name }}</p>
    </div>

    <div class="mb-4">
      <label for="newPassword" class="block text-sm font-medium text-gray-700">
        Password Baru
      </label>
      <input
        id="newPassword"
        type="password"
        v-model="newPasswordInput"
        class="mt-1 block w-full px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500"
        :class="{ 'border-red-500': errors.newPassword }"
      />
      <p v-if="errors.newPassword" class="text-sm text-red-500 mt-1">
        {{ errors.newPassword }}
      </p>
    </div>

    <div class="mb-4">
      <label for="confirmPassword" class="block text-sm font-medium text-gray-700">
        Konfirmasi Password
      </label>
      <input
        id="confirmPassword"
        type="password"
        v-model="confirmPasswordInput"
        class="mt-1 block w-full px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500"
        :class="{ 'border-red-500': errors.confirmPassword }"
      />
      <p v-if="errors.confirmPassword" class="text-sm text-red-500 mt-1">
        {{ errors.confirmPassword }}
      </p>
    </div>

    <button
      type="submit"
      class="w-full bg-teal-500 text-white py-2 rounded-lg hover:bg-teal-600 focus:ring-4 focus:ring-teal-300 transition duration-300"
      :disabled="isLoading"
    >
    {{ isLoading ? "Memuat..." : "Reset Password" }}
    </button>
    <p class="text-center text-gray-500 text-sm mt-4">
      Kembali ke halaman
      <a
        href="/login"
        class="text-gray-800 underline hover:text-teal-500 cursor-pointer"
      >
        Login
      </a>
    </p>
  </form>
</template>
