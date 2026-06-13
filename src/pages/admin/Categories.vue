<script setup>
import { computed, ref } from 'vue'

const categories = ref([
  { id: 1, name: 'Coffee', slug: 'coffee', description: 'Cà phê nguyên chất và pha chế.', status: 'Hiển thị' },
  { id: 2, name: 'Milk Tea', slug: 'milk-tea', description: 'Trà sữa thơm mát và mềm mại.', status: 'Hiển thị' },
  { id: 3, name: 'Hot Chocolate', slug: 'hot-chocolate', description: 'Sô-cô-la nóng và béo ngậy.', status: 'Ẩn' },
])

const search = ref('')
const statusFilter = ref('Tất cả')
const editingId = ref(null)
const message = ref('')

const form = ref({
  name: '',
  slug: '',
  description: '',
  status: 'Hiển thị',
})

const filteredCategories = computed(() => {
  return categories.value.filter((category) => {
    const keyword = search.value.toLowerCase()
    const matchSearch = !keyword
      || category.name.toLowerCase().includes(keyword)
      || category.slug.toLowerCase().includes(keyword)
      || category.description.toLowerCase().includes(keyword)

    const matchStatus = statusFilter.value === 'Tất cả' || category.status === statusFilter.value

    return matchSearch && matchStatus
  })
})

function resetForm() {
  form.value = {
    name: '',
    slug: '',
    description: '',
    status: 'Hiển thị',
  }
  editingId.value = null
}

function saveCategory() {
  if (!form.value.name || !form.value.slug) {
    message.value = 'Vui lòng nhập tên và slug.'
    return
  }

  if (editingId.value) {
    categories.value = categories.value.map((category) =>
      category.id === editingId.value ? { ...category, ...form.value } : category
    )
    message.value = 'Danh mục đã được cập nhật.'
  } else {
    categories.value = [{
      id: Date.now(),
      ...form.value,
    }, ...categories.value]
    message.value = 'Danh mục mới đã được thêm.'
  }

  resetForm()
}

function editCategory(category) {
  editingId.value = category.id
  form.value = { ...category }
}

function deleteCategory(categoryId) {
  categories.value = categories.value.filter((category) => category.id !== categoryId)
  if (editingId.value === categoryId) {
    resetForm()
  }
  message.value = 'Danh mục đã được xóa.'
}
</script>

<template>
  <section class="admin-page py-4">
    <div class="container-fluid">
      <div class="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
        <div>
          <h1 class="h3 mb-1">Quản lý danh mục</h1>
          <p class="text-muted mb-0">Thêm, sửa, xóa và lọc danh mục sản phẩm.</p>
        </div>
      </div>

      <div class="row g-4">
        <div class="col-lg-4">
          <div class="card shadow-sm rounded-4 p-4">
            <h2 class="h5 fw-bold mb-3">{{ editingId ? 'Chỉnh sửa danh mục' : 'Thêm danh mục' }}</h2>
            <form @submit.prevent="saveCategory" class="row g-3">
              <div class="col-12">
                <label class="form-label">Tên danh mục</label>
                <input v-model="form.name" class="form-control" required />
              </div>
              <div class="col-12">
                <label class="form-label">Slug</label>
                <input v-model="form.slug" class="form-control" required />
              </div>
              <div class="col-12">
                <label class="form-label">Trạng thái</label>
                <select v-model="form.status" class="form-select">
                  <option>Hiển thị</option>
                  <option>Ẩn</option>
                </select>
              </div>
              <div class="col-12">
                <label class="form-label">Mô tả</label>
                <textarea v-model="form.description" rows="4" class="form-control"></textarea>
              </div>
              <div class="col-12">
                <button type="submit" class="btn btn-success me-2">{{ editingId ? 'Cập nhật' : 'Thêm danh mục' }}</button>
                <button v-if="editingId" type="button" class="btn btn-outline-secondary" @click="resetForm">Hủy</button>
              </div>
            </form>
            <div v-if="message" class="alert alert-success mt-3 mb-0">{{ message }}</div>
          </div>
        </div>

        <div class="col-lg-8">
          <div class="card shadow-sm rounded-4 p-4">
            <div class="row g-3 mb-3">
              <div class="col-md-6">
                <input v-model="search" class="form-control" placeholder="Tìm theo tên, slug hoặc mô tả" />
              </div>
              <div class="col-md-6">
                <select v-model="statusFilter" class="form-select">
                  <option>Tất cả</option>
                  <option>Hiển thị</option>
                  <option>Ẩn</option>
                </select>
              </div>
            </div>

            <div class="table-responsive">
              <table class="table table-hover align-middle mb-0">
                <thead class="table-light">
                  <tr>
                    <th>Tên</th>
                    <th>Slug</th>
                    <th>Mô tả</th>
                    <th>Trạng thái</th>
                    <th class="text-end">Hành động</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="category in filteredCategories" :key="category.id">
                    <td>{{ category.name }}</td>
                    <td>{{ category.slug }}</td>
                    <td>{{ category.description }}</td>
                    <td>{{ category.status }}</td>
                    <td class="text-end action-cell">
                      <button class="btn btn-sm btn-primary" @click="editCategory(category)">Sửa</button>
                      <button class="btn btn-sm btn-outline-danger" @click="deleteCategory(category.id)">Xóa</button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.admin-page {
  min-height: calc(100vh - 112px);
}
</style>
