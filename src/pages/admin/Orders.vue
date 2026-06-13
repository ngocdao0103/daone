<script setup>
import { computed, ref } from 'vue'

const orders = ref([
  { id: 1001, customer: 'Nguyễn Văn A', total: 520000, status: 'Đang xử lý', paymentMethod: 'COD', createdAt: '2026-05-02' },
  { id: 1002, customer: 'Trần Thị B', total: 280000, status: 'Hoàn tất', paymentMethod: 'Banking', createdAt: '2026-05-05' },
  { id: 1003, customer: 'Lê Văn C', total: 880000, status: 'Đã hủy', paymentMethod: 'COD', createdAt: '2026-05-08' },
])

const search = ref('')
const statusFilter = ref('Tất cả')
const paymentFilter = ref('Tất cả')
const editingId = ref(null)
const message = ref('')

const form = ref({
  customer: '',
  total: 0,
  status: 'Đang xử lý',
  paymentMethod: 'COD',
})

const filteredOrders = computed(() => {
  return orders.value.filter((order) => {
    const keyword = search.value.toLowerCase()
    const matchSearch = !keyword
      || String(order.id).includes(keyword)
      || order.customer.toLowerCase().includes(keyword)
      || order.paymentMethod.toLowerCase().includes(keyword)

    const matchStatus = statusFilter.value === 'Tất cả' || order.status === statusFilter.value
    const matchPayment = paymentFilter.value === 'Tất cả' || order.paymentMethod === paymentFilter.value

    return matchSearch && matchStatus && matchPayment
  })
})

function resetForm() {
  form.value = {
    customer: '',
    total: 0,
    status: 'Đang xử lý',
    paymentMethod: 'COD',
  }
  editingId.value = null
}

function saveOrder() {
  if (!form.value.customer) {
    message.value = 'Vui lòng nhập tên khách hàng.'
    return
  }

  if (editingId.value) {
    orders.value = orders.value.map((order) =>
      order.id === editingId.value ? { ...order, ...form.value } : order
    )
    message.value = 'Đơn hàng đã được cập nhật.'
  } else {
    orders.value = [{
      id: Date.now(),
      ...form.value,
      createdAt: new Date().toISOString().slice(0, 10),
    }, ...orders.value]
    message.value = 'Đơn hàng mới đã được thêm.'
  }

  resetForm()
}

function editOrder(order) {
  editingId.value = order.id
  form.value = { ...order }
}

function deleteOrder(orderId) {
  orders.value = orders.value.filter((order) => order.id !== orderId)
  if (editingId.value === orderId) {
    resetForm()
  }
  message.value = 'Đơn hàng đã được xóa.'
}
</script>

<template>
  <section class="admin-page py-4">
    <div class="container-fluid">
      <div class="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
        <div>
          <h1 class="h3 mb-1">Quản lý đơn hàng</h1>
          <p class="text-muted mb-0">Quản trị trạng thái, thanh toán và tìm kiếm đơn hàng.</p>
        </div>
      </div>

      <div class="row g-4">
        <div class="col-lg-4">
          <div class="card shadow-sm rounded-4 p-4">
            <h2 class="h5 fw-bold mb-3">{{ editingId ? 'Chỉnh sửa đơn hàng' : 'Thêm đơn hàng' }}</h2>
            <form @submit.prevent="saveOrder" class="row g-3">
              <div class="col-12">
                <label class="form-label">Khách hàng</label>
                <input v-model="form.customer" class="form-control" required />
              </div>
              <div class="col-12">
                <label class="form-label">Tổng tiền</label>
                <input v-model.number="form.total" type="number" min="0" class="form-control" required />
              </div>
              <div class="col-12">
                <label class="form-label">Trạng thái</label>
                <select v-model="form.status" class="form-select">
                  <option>Đang xử lý</option>
                  <option>Hoàn tất</option>
                  <option>Đã hủy</option>
                </select>
              </div>
              <div class="col-12">
                <label class="form-label">Phương thức thanh toán</label>
                <select v-model="form.paymentMethod" class="form-select">
                  <option>COD</option>
                  <option>Banking</option>
                  <option>Ví điện tử</option>
                </select>
              </div>
              <div class="col-12">
                <button type="submit" class="btn btn-success me-2">{{ editingId ? 'Cập nhật' : 'Thêm đơn hàng' }}</button>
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
                <input v-model="search" class="form-control" placeholder="Tìm theo mã hoặc tên khách hàng" />
              </div>
              <div class="col-md-3">
                <select v-model="statusFilter" class="form-select">
                  <option>Tất cả</option>
                  <option>Đang xử lý</option>
                  <option>Hoàn tất</option>
                  <option>Đã hủy</option>
                </select>
              </div>
              <div class="col-md-4">
                <select v-model="paymentFilter" class="form-select">
                  <option>Tất cả</option>
                  <option>COD</option>
                  <option>Banking</option>
                  <option>Ví điện tử</option>
                </select>
              </div>
            </div>

            <div class="table-responsive">
              <table class="table table-hover align-middle mb-0">
                <thead class="table-light">
                  <tr>
                    <th>Mã đơn</th>
                    <th>Khách hàng</th>
                    <th>Tổng tiền</th>
                    <th>Thanh toán</th>
                    <th>Trạng thái</th>
                    <th>Ngày tạo</th>
                    <th class="text-end">Hành động</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="order in filteredOrders" :key="order.id">
                    <td>#{{ order.id }}</td>
                    <td>{{ order.customer }}</td>
                    <td>{{ order.total.toLocaleString('vi-VN') }}₫</td>
                    <td>{{ order.paymentMethod }}</td>
                    <td>{{ order.status }}</td>
                    <td>{{ order.createdAt }}</td>
                    <td class="text-end action-cell">
                      <button class="btn btn-sm btn-primary" @click="editOrder(order)">Sửa</button>
                      <button class="btn btn-sm btn-outline-danger" @click="deleteOrder(order.id)">Xóa</button>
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
