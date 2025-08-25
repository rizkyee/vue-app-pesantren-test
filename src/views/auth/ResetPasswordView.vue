<script>
import { ref } from "vue";
import { useRouter } from "vue-router";
import ErrorModal from "@/components/login/Modal.vue";
import ResetPasswordForm from "@/components/login/form/ResetPasswordForm.vue";

export default {
  name: "ResetPasswordView",
  components: {
    ErrorModal,
    ResetPasswordForm,
  },
  setup() {
    const router = useRouter();
    const isLoading = ref(false);
    const isModalVisible = ref(false);
    const modalType = ref(""); // "success" atau "error"
    const modalTitle = ref("");
    const modalMessage = ref("");

    const handleResetPassword = (formData) => {
      const { name, newPassword, confirmPassword } = formData;

      // Mulai loading
      isLoading.value = true;

      setTimeout(() => {
        isLoading.value = false;

        // Simulasi reset password gagal
        const isResetFailed = false; // Ubah ke true jika ingin tes modal error

        if (isResetFailed) {
          // Tampilkan modal gagal
          modalType.value = "error";
          modalTitle.value = "Reset Password Gagal";
          modalMessage.value =
            "Terjadi kesalahan pada sistem. Silakan coba lagi.";
          isModalVisible.value = true;
        } else {
          // Tampilkan modal sukses
          modalType.value = "success";
          modalTitle.value = "Reset Password Berhasil";
          modalMessage.value =
            "Password Anda berhasil direset. Silakan login dengan password baru.";
          isModalVisible.value = true;

          // Redirect ke halaman login
          setTimeout(() => {
            router.push("/login");
          }, 2000);
        }
      }, 2000);
    };

    return {
      isLoading,
      isModalVisible,
      modalType,
      modalTitle,
      modalMessage,
      handleResetPassword,
    };
  },
};
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-200 p-6">
    <div class="bg-white shadow-2xl rounded-3xl p-8 w-full max-w-md">
      <h2
        class="text-3xl font-bold text-center drop-shadow-lg bg-gradient-to-r from-teal-600 to-teal-200 bg-clip-text text-transparent"
      >
        Reset Password
      </h2>
      <p class="text-gray-500 text-center mb-6">Atur ulang password Anda</p>

      <!-- Import ResetPasswordForm -->
      <ResetPasswordForm
        :isLoading="isLoading"
        @submit="handleResetPassword"
      />

    </div>

    <!-- ErrorModal Component -->
    <!-- Bisa "success" atau "error" -->
    <transition name="modal-fade">
    <ErrorModal
      v-if="isModalVisible"
      :title="modalTitle"
      :message="modalMessage"
      :type="modalType"
    @close="isModalVisible = false"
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
