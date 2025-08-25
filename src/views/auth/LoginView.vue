<script>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { ERROR_MESSAGES } from "@/utils/validationMessages.js";
import LoginForm from "@/components/login/form/LoginForm.vue";
import ErrorModal from "@/components/login/Modal.vue";


export default {
  components: { LoginForm,  ErrorModal},
  setup() {
    const router = useRouter();
    const isLoading = ref(false);
    const errors = ref({});
    const showErrorModal = ref(false);
    const modalMessage = ref("");

    const validateInput = (name, password) => {
      errors.value = {};
      if (!name.trim()) errors.value.name = ERROR_MESSAGES.nameRequired;
      else if (name.length < 3) errors.value.name = ERROR_MESSAGES.nameMin;
      if (!password.trim()) errors.value.password = ERROR_MESSAGES.passwordRequired;
      else if (password.length < 6) errors.value.password = ERROR_MESSAGES.passwordMin;
      return Object.keys(errors.value).length === 0;
    };

    const login = async ({ name, password }) => {
      if (!validateInput(name, password)) return;
      isLoading.value = true;
      showErrorModal.value = false;
      try {
        await new Promise((resolve) => setTimeout(resolve, 2000));
        if (name === "admin" && password === "password") {
          router.push("/dashboard");
        } else {
          modalMessage.value = ERROR_MESSAGES.invalidLogin;
          showErrorModal.value = true;
        }
      } finally {
        isLoading.value = false;
      }
    };

    const goToReset = () => {
      router.push("/reset-password");
    };

    return { isLoading, errors, showErrorModal, modalMessage, login, goToReset };

  },
};
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-200 p-6">
    <div class="bg-white shadow-2xl rounded-3xl p-8 w-full max-w-md">
      <h2
        class="text-3xl font-bold text-center drop-shadow-lg bg-gradient-to-r from-teal-600 to-teal-200 bg-clip-text text-transparent"
      >
        Login Sekarang
      </h2>
      <p class="text-gray-500 text-center mb-6">Masuk untuk mengakses Admin Panel</p>

      <!-- form login -->
      <LoginForm
        :isLoading="isLoading"
        :errors="errors"
        @submit="login"
      />

      <p class="text-center text-gray-500 text-sm mt-4">
        Lupa password?
        <a
          @click="goToReset"
          class="text-gray-800 underline hover:text-teal-500 cursor-pointer"
        >
          Reset di sini
        </a>
      </p>
    </div>

    <transition name="modal-fade">
      <ErrorModal
        v-if="showErrorModal"
        :message="modalMessage"
        @close="showErrorModal = false"
      />
    </transition>
  </div>
</template>

<style scoped>
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.3s ease;
}
.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}
</style>
