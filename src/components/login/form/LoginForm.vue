
<script>
import { ref } from "vue";
import Loader from "@/components/loader/Loader.vue";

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

  <template>
    <form @submit.prevent="submitForm" >
      <div class="mb-4">
        <label for="name" class="block text-sm font-medium text-gray-700">
          Nama Pengguna
        </label>
<!--        <input-->
<!--          id="name"-->
<!--          type="text"-->
<!--          v-model="formData.name"-->
<!--          placeholder="Nama anda"-->
<!--          class="mt-1 block w-full px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500"-->
<!--        />-->
        <input
          id="name"
          type="text"
          v-model="formData.name"
          placeholder="Nama anda"
          class="mt-1 block w-full px-4 py-2 border border-tealAqua rounded-lg outline-none focus:ring-2 focus:ring-tealAqua focus:border-tealAqua hover:border-tealAqua hover:ring-1 hover:ring-tealAqua"
        />

        <p class="text-sm text-red-500 mt-1">{{ errors.name }}</p>
      </div>

      <div class="mb-4">
        <label for="password" class="block text-sm font-medium text-gray-700">
          Password
        </label>
        <input
          id="password"
          type="password"
          v-model="formData.password"
          placeholder="Password anda"
          class="mt-1 block w-full px-4 py-2 border border-tealAqua rounded-lg outline-none focus:ring-2 focus:ring-tealAqua focus:border-tealAqua hover:border-tealAqua hover:ring-1 hover:ring-tealAqua"
        />
        <p  class="text-sm text-red-500 mt-1">{{ errors.password }}</p>
      </div>

      <button
        type="submit"
        class="w-full bg-teal-500 text-white py-2 rounded-lg hover:bg-teal-600 focus:ring-4 focus:ring-teal-300 transition duration-300"
        :disabled="isLoading"
      >
        {{ isLoading ? "Memuat..." : "Masuk" }}
      </button>
    </form>
  </template>
