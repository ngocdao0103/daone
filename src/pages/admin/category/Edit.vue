<template>
  <section class="admin-page py-4">
    <div class="container-fluid">
      <div v-if="category" class="mb-4">
        <h1 class="h3 mb-1">Chỉnh sửa danh mục</h1>
        <p class="text-muted mb-0">Cập nhật thông tin cho danh mục <strong>{{ category.name }}</strong>.</p>
      </div>

      <div v-if="category" class="card shadow-sm rounded-4 p-4">
        <form @submit.prevent="submitForm" class="row g-3">
          <div class="col-12">
            <label class="form-label" for="categoryName">Tên danh mục</label>
            <input
              id="categoryName"
              v-model="name"
              type="text"
              class="form-control"
              required
            />
          </div>

          <div class="col-12">
            <label class="form-label" for="categoryDescription">Mô tả</label>
            <textarea
              id="categoryDescription"
              v-model="description"
              class="form-control"
              rows="4"
            ></textarea>
          </div>

          <div class="col-12">
            <button type="submit" class="btn btn-primary">
              <i class="bi bi-save me-2"></i> Cập nhật
            </button>
            <RouterLink to="/admin/categorylist" class="btn btn-outline-secondary ms-2">
              Quay lại
            </RouterLink>
          </div>

          <div v-if="message" class="col-12">
            <div class="alert alert-success mb-0">
              {{ message }}
            </div>
          </div>
        </form>
      </div>

      <div v-else class="alert alert-warning">
        Không tìm thấy danh mục. Vui lòng chọn lại danh mục từ danh sách.
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const id = Number(route.params.id)

const categories = [
  { id: 1, name: 'Coffee', description: 'Cà phê nguyên chất và pha chế.' },
  { id: 2, name: 'Milk Tea', description: 'Trà sữa thơm mát và mềm mại.' },
  { id: 3, name: 'Hot Chocolate', description: 'Socola nóng và béo ngậy.' }
]

const category = computed(() => categories.find((item) => item.id === id))
const name = ref(category.value?.name ?? '')
const description = ref(category.value?.description ?? '')
const message = ref('')

function submitForm() {
  if (!name.value.trim()) {
    message.value = 'Tên danh mục không được để trống.'
    return
  }

  message.value = `Danh mục "${name.value}" đã được cập nhật.`
  setTimeout(() => {
    router.push('/admin/categorylist')
  }, 900)
}
</script>

<style scoped>
.admin-page {
  min-height: calc(100vh - 112px);
}
</style>