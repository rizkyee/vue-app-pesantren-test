// LoginView.vue
<template>
  <div class="flex items-center justify-center min-h-screen bg-gray-100">
    <div class="w-full max-w-md p-8 bg-white rounded-lg shadow-lg">
      <h2 class="text-2xl font-bold text-center text-gray-800">Login</h2>

      <LoginForm
        :isLoading="isLoading"
        :errors="errors"
        @submit="login"
      />

      <div v-if="showErrorModal" class="mt-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
        {{ modalMessage }}
      </div>
    </div>
  </div>
</template>

<script>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { ERROR_MESSAGES } from "@/utils/validationMessages.js";
import LoginForm from "@/components/LoginForm.vue";

export default {
  components: { LoginForm },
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

    return { isLoading, errors, showErrorModal, modalMessage, login };
  },
};
</script>

<!-- LoginForm.vue -->
<template>
  <form @submit.prevent="submitForm" class="mt-6">
    <div class="mb-4">
      <label for="name" class="block text-gray-700 font-semibold">Nama</label>
      <input
        id="name"
        type="text"
        v-model="formData.name"
        class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-teal-300"
      />
      <p v-if="errors.name" class="text-red-500 text-sm mt-1">{{ errors.name }}</p>
    </div>

    <div class="mb-4">
      <label for="password" class="block text-gray-700 font-semibold">Password</label>
      <input
        id="password"
        type="password"
        v-model="formData.password"
        class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-teal-300"
      />
      <p v-if="errors.password" class="text-red-500 text-sm mt-1">{{ errors.password }}</p>
    </div>

    <button
      type="submit"
      :disabled="isLoading"
      class="w-full py-3 bg-teal-500 text-white font-semibold rounded-lg shadow-lg flex items-center justify-center gap-2 hover:bg-teal-600 transition"
    >
      <Loader v-if="isLoading" />
      <span>{{ isLoading ? "Memuat..." : "Login" }}</span>
    </button>
  </form>
</template>

<script>
import { ref } from "vue";
import Loader from "@/components/Loader.vue";

export default {
  components: { Loader },
  props: {
    isLoading: Boolean,
    errors: Object,
  },
  emits: ["submit"],
  setup(_, { emit }) {
    const formData = ref({ name: "", password: "" });
    const submitForm = () => emit("submit", { ...formData.value });
    return { formData, submitForm };
  },
};
</script>



<!--Real Utaman Login View -->

<script>
import { ref } from "vue";
import { useRouter } from "vue-router";
import LoginForm from "@/components/login/form/LoginForm.vue";
import ErrorModal from "@/components/login/Modal.vue";

export default {
  name: "LoginView",
  components: {
    LoginForm,
    ErrorModal,
  },
  setup() {
    const router = useRouter();
    const isLoading = ref(false);
    const errors = ref({ name: "", password: "" });
    const showErrorModal = ref(false);
    const modalMessage = ref("");
    const nameInput = ref(""); // Input awal untuk nama pengguna
    const passwordInput = ref(""); // Input awal untuk password

    const login = ({ name: enteredName, password: enteredPassword }) => {
      // Reset errors setiap kali login dipanggil
      errors.value = { name: "", password: "" };

      // Validasi Nama
      if (!enteredName.trim()) {
        errors.value.name = "Nama tidak boleh kosong!";
      } else if (enteredName.length < 3) {
        errors.value.name = "Nama harus minimal 3 karakter.";
      }

      // Validasi Password
      if (!enteredPassword.trim()) {
        errors.value.password = "Password tidak boleh kosong!";
      } else if (enteredPassword.length < 6) {
        errors.value.password = "Password harus minimal 6 karakter.";
      }

      // Jika ada error di salah satu field, hentikan proses login
      if (errors.value.name || errors.value.password) {
        return;
      }

      isLoading.value = true;

      // Simulasi proses login
      setTimeout(() => {
        isLoading.value = false;

        if (enteredName === "admin" && enteredPassword === "password") {
          router.push("/dashboard");
        } else {
          modalMessage.value = "Nama pengguna atau password salah.";
          showErrorModal.value = true;
        }
      }, 2000);
    };

    const goToReset = () => {
      router.push("/reset-password");
    };

    return {
      isLoading,
      errors,
      showErrorModal,
      modalMessage,
      login,
      goToReset,
      nameInput,
      passwordInput,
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
        Login Sekarang
      </h2>
      <p class="text-gray-500 text-center mb-6">Masuk untuk mengakses Admin Panel</p>

      <!-- form login -->
      <form @submit.prevent="login({ name: nameInput, password: passwordInput })">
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
          <label for="password" class="block text-sm font-medium text-gray-700">
            Password
          </label>
          <input
            id="password"
            type="password"
            v-model="passwordInput"
            class="mt-1 block w-full px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500"
            :class="{ 'border-red-500': errors.password }"
          />
          <p v-if="errors.password" class="text-sm text-red-500 mt-1">{{ errors.password }}</p>
        </div>

        <button
          type="submit"
          class="w-full bg-teal-500 text-white py-2 rounded-lg hover:bg-teal-600 focus:ring-4 focus:ring-teal-300 transition duration-300"
          :disabled="isLoading"
        >
          {{ isLoading ? "Memuat..." : "Masuk" }}
        </button>
      </form>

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


<!--Real Utama LoginForm-->


<script>
import { ref } from "vue";
import Loader from "@/components/loader/Loader.vue";

export default {
  components: { Loader }, // Menambahkan komponen loader untuk digunakan di template.
  props: {
    isLoading: Boolean, // Properti props untuk menerima status loading dari komponen induk.
    errors: Object, // Properti props untuk menerima pesan error validasi dari komponen induk.
  },
  emits: ["submit"], // Mendeklarasikan event 'submit' yang dapat dipancarkan ke komponen induk.
  setup(props, { emit }) {
    const name = ref(""); // State reaktif untuk menyimpan nilai input nama pengguna.
    const password = ref(""); // State reaktif untuk menyimpan nilai input password.

    // Fungsi untuk menangani submit form.
    const handleSubmit = () => {
      // Emit event 'submit' ke komponen induk dengan membawa data nama dan password.
      emit("submit", { name: name.value, password: password.value });
    };

    // Mengembalikan data dan fungsi agar bisa digunakan di template.
    return {
      name, // Data reaktif untuk input nama pengguna.
      password, // Data reaktif untuk input password.
      isLoading: props.isLoading, // Properti props isLoading untuk mengatur status tombol login.
      handleSubmit, // Fungsi untuk menangani submit form.
    };
  },
};
</script>

<template>
  <form @submit.prevent="handleSubmit" class="space-y-5">
    <div>
      <label class="block text-gray-800 font-medium">Nama</label>
      <input
        type="text"
        v-model="name"
        class="w-full px-4 py-3 mt-2 bg-gray-200 tracking-wide text-gray-700 border border-tealAqua rounded-lg shadow-md focus:outline-tealAqua placeholder-gray-500"
        placeholder="Masukkan Nama Anda"
      />
      <p v-if="errors.name" class="text-sm text-red-600 mt-2">
        {{ errors.name }}
      </p>
    </div>
    <div>
      <label class="block text-gray-800 font-medium">Password</label>
      <input
        type="password"
        v-model="password"
        class="w-full px-4 py-3 mt-2 bg-gray-200 tracking-wide text-gray-700 border border-tealAqua rounded-lg shadow-md focus:outline-tealAqua placeholder-gray-500"
        placeholder="Masukkan password"
      />
      <p v-if="errors.password" class="text-sm text-red-600 mt-2">
        {{ errors.password }}
      </p>
    </div>
    <button
      type="submit"
      :disabled="isLoading"
      class="w-full py-3 bg-tealAqua text-white font-semibold rounded-lg shadow-lg hover:opacity-90 transition duration-300 transform hover:bg-teal-600 hover:scale-105"
    >
      <Loader v-if="isLoading" />
      <span v-else>Login</span>
    </button>
  </form>
</template>






<!--SIDEBAR AWAL -->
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
    class="bg-white/90 backdrop-blur-lg shadow-lg w-80 transition-transform duration-300 p-5 flex flex-col fixed inset-y-0 z-40 lg:relative overflow-y-auto border-r border-gray-200"
    :class="{ '-translate-x-full': !isOpen, 'translate-x-0': isOpen, 'lg:-translate-x-full': !isOpen }"
  >
    <!-- Header Sidebar -->
    <div class="flex items-center justify-between mb-6 border-b pb-3">
      <h2 class="text-xl font-bold text-tealAqua tracking-wide">Admin Panel</h2>
      <button @click="$emit('toggle-sidebar')" class="lg:hidden text-gray-600 hover:text-red-500 transition">
        <i class="bi bi-x-lg text-2xl"></i>
      </button>
    </div>

    <!-- Navigasi -->
    <nav class="flex-1">
      <ul class="space-y-5">
        <!-- Dashboard -->
        <li>
          <a href="#" class="flex items-center p-2 text-gray-700 rounded-lg transition text-sm hover:bg-gradient-to-r hover:from-tealAqua/30 hover:to-[#E0F5F5] hover:text-[#257F7E] hover:shadow-md">
            <i class="bi bi-house-door-fill text-gray-600 bg-gray-200 p-2 rounded-md mr-3 transition"></i> Dashboard
          </a>
        </li>

        <!-- Santri -->
        <li class="relative">
          <button @click="toggleDropdown" class="flex items-center w-full p-2 text-gray-700 rounded-lg transition text-sm hover:bg-gradient-to-r  hover:from-tealAqua/30  hover:to-[#E0F5F5] hover:text-[#257F7E] hover:shadow-md">
            <i class="bi bi-people-fill text-gray-600 bg-gray-200 p-2 rounded-md mr-3 transition"></i> Santri
            <i class="bi bi-chevron-down ml-auto transform transition-transform" :class="{ 'rotate-180': isDropdownOpen }"></i>
          </button>
          <ul v-if="isDropdownOpen" class="ml-6 space-y-2 mt-2 transition-all duration-300 origin-top scale-y-100">
            <li>
              <a href="#" class="block p-2 text-gray-700 rounded-lg text-sm hover:bg-tealAqua/30 hover:text-[#257F7E] transition">
                ➕ Add Santri
              </a>
            </li>
          </ul>
        </li>

        <!-- Pendidik -->
        <li>
          <a href="#" class="flex items-center p-2 text-gray-700 rounded-lg transition text-sm hover:bg-gradient-to-r  hover:from-tealAqua/30  hover:to-[#E0F5F5] hover:text-[#257F7E] hover:shadow-md">
            <i class="bi bi-person-badge text-gray-600 bg-gray-200 p-2 rounded-md mr-3 transition"></i> Pendidik
          </a>
        </li>

        <!--Katalog Kitab-->
        <li>
          <a href="#" class="flex items-center p-2 text-gray-700 rounded-lg transition text-sm hover:bg-gradient-to-r  hover:from-tealAqua/30  hover:to-[#E0F5F5] hover:text-[#257F7E] hover:shadow-md">
            <i class="bi bi-journal-bookmark-fill text-gray-600 bg-gray-200 p-2 rounded-md mr-3 transition"></i> Katalog Kitab
          </a>
        </li>

        <!--Jadwal Diniyah-->
        <li>
          <a href="#" class="flex items-center p-2 text-gray-700 rounded-lg transition text-sm hover:bg-gradient-to-r  hover:from-tealAqua/30  hover:to-[#E0F5F5] hover:text-[#257F7E] hover:shadow-md">
            <i class="bi bi-calendar-event text-gray-600 bg-gray-200 p-2 rounded-md mr-3 transition"></i> Jadwal Diniyah
          </a>
        </li>

        <!--Rekapitulasi Mengajar-->
        <li>
          <a href="#" class="flex items-center p-2 text-gray-700 rounded-lg transition text-sm hover:bg-gradient-to-r  hover:from-tealAqua/30  hover:to-[#E0F5F5] hover:text-[#257F7E] hover:shadow-md">
            <i class="bi-clipboard-check text-gray-600 bg-gray-200 p-2 rounded-md mr-3 transition"></i> Rekapitulasi Mengajar
          </a>
        </li>


        <!--Rekapitulasi Mengajar-->
        <li>
          <a href="#" class="flex items-center p-2 text-gray-700 rounded-lg transition text-sm hover:bg-gradient-to-r  hover:from-tealAqua/30  hover:to-[#E0F5F5] hover:text-[#257F7E] hover:shadow-md">
            <i class="bi-person-gear text-gray-600 bg-gray-200 p-2 rounded-md mr-3 transition"></i> Users
          </a>
        </li>

      </ul>
    </nav>

    <!-- Footer -->
    <div class="mt-10 text-center text-gray-500 text-sm">
      <p>&copy; 2025 Admin Panel</p>
    </div>
  </aside>
</template>



<!--SIDEBAR AWAL END -->


