<script setup>
import { computed, ref } from 'vue'

const users = ref([
  { id: 1, name: 'Nguyễn Văn A', email: 'vana@example.com', phone: '0909000001', role: 'Khách hàng', status: 'Hoạt động', createdAt: '2026-05-01' },
  { id: 2, name: 'Trần Thị B', email: 'thib@example.com', phone: '0909000002', role: 'Admin', status: 'Hoạt động', createdAt: '2026-04-20' },
  { id: 3, name: 'Lê Văn C', email: 'vanc@example.com', phone: '0909000003', role: 'Khách hàng', status: 'Tạm khóa', createdAt: '2026-03-10' },
])

const search = ref('')
const roleFilter = ref('Tất cả')
const statusFilter = ref('Tất cả')
const editingId = ref(null)
const message = ref('')

const form = ref({
  name: '',
  email: '',
  phone: '',
  role: 'Khách hàng',
  status: 'Hoạt động',
})

const filteredUsers = computed(() => {
  return users.value.filter((user) => {
    const keyword = search.value.toLowerCase()
    const matchSearch = !keyword
      || user.name.toLowerCase().includes(keyword)
      || user.email.toLowerCase().includes(keyword)
      || user.phone.includes(keyword)

    const matchRole = roleFilter.value === 'Tất cả' || user.role === roleFilter.value
    const matchStatus = statusFilter.value === 'Tất cả' || user.status === statusFilter.value

    return matchSearch && matchRole && matchStatus
  })
})

function resetForm() {
  form.value = {
    name: '',
    email: '',
    phone: '',
    role: 'Khách hàng',
    status: 'Hoạt động',
  }
  editingId.value = null
}

function saveUser() {
  if (!form.value.name || !form.value.email) {
    message.value = 'Vui lòng nhập tên và email.'
    return
  }

  if (editingId.value) {
    users.value = users.value.map((user) =>
      user.id === editingId.value
        ? { ...user, ...form.value, createdAt: user.createdAt }
        : user
    )
    message.value = 'Người dùng đã được cập nhật.'
  } else {
    users.value = [{
      id: Date.now(),
      ...form.value,
      createdAt: new Date().toISOString().slice(0, 10),
    }, ...users.value]
    message.value = 'Người dùng mới đã được thêm.'
  }

  resetForm()
}

function editUser(user) {
  editingId.value = user.id
  form.value = { ...user }
}

function deleteUser(userId) {
  users.value = users.value.filter((user) => user.id !== userId)
  if (editingId.value === userId) {
    resetForm()
  }
  message.value = 'Người dùng đã được xóa.'
}
</script>

<template>
  <section class="admin-page py-4">
    <div class="container-fluid">
      <div class="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
        <div>
          <h1 class="h3 mb-1">Quản lý người dùng</h1>
          <p class="text-muted mb-0">Theo dõi tài khoản và trạng thái hoạt động của khách hàng và quản trị viên.</p>
        </div>
      </div>

      <div class="row g-4">
        <div class="col-lg-4">
          <div class="card shadow-sm rounded-4 p-4">
            <h2 class="h5 fw-bold mb-3">{{ editingId ? 'Chỉnh sửa người dùng' : 'Thêm người dùng' }}</h2>
            <form @submit.prevent="saveUser" class="row g-3">
              <div class="col-12">
                <label class="form-label">Họ và tên</label>
                <input v-model="form.name" class="form-control" required />
              </div>
              <div class="col-12">
                <label class="form-label">Email</label>
                <input v-model="form.email" type="email" class="form-control" required />
              </div>
              <div class="col-12">
                <label class="form-label">Số điện thoại</label>
                <input v-model="form.phone" class="form-control" />
              </div>
              <div class="col-12">
                <label class="form-label">Vai trò</label>
                <select v-model="form.role" class="form-select">
                  <option>Khách hàng</option>
                  <option>Admin</option>
                </select>
              </div>
              <div class="col-12">
                <label class="form-label">Trạng thái</label>
                <select v-model="form.status" class="form-select">
                  <option>Hoạt động</option>
                  <option>Tạm khóa</option>
                </select>
              </div>
              <div class="col-12">
                <button type="submit" class="btn btn-success me-2">{{ editingId ? 'Cập nhật' : 'Thêm người dùng' }}</button>
                <button v-if="editingId" type="button" class="btn btn-outline-secondary" @click="resetForm">Hủy</button>
              </div>
            </form>
            <div v-if="message" class="alert alert-success mt-3 mb-0">{{ message }}</div>
          </div>
        </div>

        <div class="col-lg-8">
          <div class="card shadow-sm rounded-4 p-4">
            <div class="row g-3 mb-3">
              <div class="col-md-5">
                <input v-model="search" class="form-control" placeholder="Tìm theo tên, email hoặc số điện thoại" />
              </div>
              <div class="col-md-3">
                <select v-model="roleFilter" class="form-select">
                  <option>Tất cả</option>
                  <option>Khách hàng</option>
                  <option>Admin</option>
                </select>
              </div>
              <div class="col-md-4">
                <select v-model="statusFilter" class="form-select">
                  <option>Tất cả</option>
                  <option>Hoạt động</option>
                  <option>Tạm khóa</option>
                </select>
              </div>
            </div>

            <div class="table-responsive">
              <table class="table table-hover align-middle mb-0">
                <thead class="table-light">
                  <tr>
                    <th>Tên</th>
                    <th>Email</th>
                    <th>SĐT</th>
                    <th>Vai trò</th>
                    <th>Trạng thái</th>
                    <th>Ngày tạo</th>
                    <th class="text-end">Hành động</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="user in filteredUsers" :key="user.id">
                    <td>{{ user.name }}</td>
                    <td>{{ user.email }}</td>
                    <td>{{ user.phone }}</td>
                    <td>{{ user.role }}</td>
                    <td>
                      <span :class="user.status === 'Hoạt động' ? 'badge bg-success' : 'badge bg-warning text-dark'">
                        {{ user.status }}
                      </span>
                    </td>
                    <td>{{ user.createdAt }}</td>
                    <td class="text-end action-cell">
                      <button class="btn btn-sm btn-primary" @click="editUser(user)">Sửa</button>
                      <button class="btn btn-sm btn-outline-danger" @click="deleteUser(user.id)">Xóa</button>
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
