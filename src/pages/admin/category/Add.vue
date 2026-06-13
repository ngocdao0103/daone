<template>
  <section class="admin-page py-4">
    <div class="container-fluid">
      <div class="mb-4">
        <h1 class="h3 mb-1">Thêm danh mục</h1>
        <p class="text-muted mb-0">Tạo danh mục sản phẩm mới cho cửa hàng.</p>
      </div>

      <div class="card shadow-sm rounded-4 p-4">
        <form @submit.prevent="submitForm" class="row g-3">
          <div class="col-12">
            <label class="form-label" for="categoryName">Tên danh mục</label>
            <input
              id="categoryName"
              v-model="name"
              type="text"
              class="form-control"
              placeholder="Nhập tên danh mục"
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
              placeholder="Mô tả ngắn về danh mục"
            ></textarea>
          </div>

          <div class="col-12">
            <button type="submit" class="btn btn-success">
              <i class="bi bi-save me-2"></i> Lưu danh mục
            </button>
            <RouterLink to="/admin/categorylist" class="btn btn-outline-secondary ms-2">
              Hủy
            </RouterLink>
          </div>

          <div v-if="message" class="col-12">
            <div class="alert alert-success mb-0">
              {{ message }}
            </div>
          </div>
        </form>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const name = ref('')
const description = ref('')
const message = ref('')

function submitForm() {
  if (!name.value.trim()) {
    message.value = 'Tên danh mục không được để trống.'
    return
  }

  message.value = 'Danh mục đã được tạo thành công.'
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