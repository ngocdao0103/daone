<template>
  <section class="admin-page py-4">
    <div class="container-fluid">
      <div class="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3 mb-4">
        <div>
          <h1 class="h3 mb-1">Danh Sách Danh Mục</h1>
          <p class="text-muted mb-0">Quản lý danh mục sản phẩm của cửa hàng.</p>
        </div>
        <RouterLink to="/admin/categoryadd" class="btn btn-success">
          <i class="bi bi-plus-lg me-2"></i> Thêm danh mục
        </RouterLink>
      </div>

      <div class="card shadow-sm rounded-4">
        <div class="table-responsive">
          <table class="table table-hover align-middle mb-0">
            <thead class="table-light">
              <tr>
                <th class="py-3">ID</th>
                <th class="py-3">Tên danh mục</th>
                <th class="py-3">Mô tả</th>
                <th class="py-3 text-end">Hành động</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="category in categories" :key="category.id">
                <td>{{ category.id }}</td>
                <td>{{ category.name }}</td>
                <td>{{ category.description }}</td>
                <td class="text-end">
                  <button @click="goEdit(category.id)" class="btn btn-sm btn-primary me-2">
                    <i class="bi bi-pencil-square me-1"></i> Sửa
                  </button>
                  <button @click="deleteCategory(category.id)" class="btn btn-sm btn-outline-danger">
                    <i class="bi bi-trash me-1"></i> Xóa
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const categories = ref([
  { id: 1, name: 'Coffee', description: 'Cà phê nguyên chất và pha chế.' },
  { id: 2, name: 'Milk Tea', description: 'Trà sữa thơm mát và mềm mại.' },
  { id: 3, name: 'Hot Chocolate', description: 'Socola nóng và béo ngậy.' }
])

function goEdit(id) {
  router.push(`/admin/categoryedit/${id}`)
}

function deleteCategory(id) {
  categories.value = categories.value.filter((item) => item.id !== id)
}
</script>

<style scoped>
.admin-page {
  min-height: calc(100vh - 112px);
}
</style>