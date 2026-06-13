<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { getCurrentUser, setCurrentUser } from '../../utils/storage'

const currentUser = ref(getCurrentUser())
const message = ref('')

const form = ref({
  name: currentUser.value?.name || '',
  email: currentUser.value?.email || '',
  phone: currentUser.value?.phone || '',
  address: currentUser.value?.address || '',
})

function saveProfile() {
  if (!currentUser.value) {
    message.value = 'Vui lòng đăng nhập để cập nhật thông tin.'
    return
  }

  const nextUser = {
    ...currentUser.value,
    name: form.value.name,
    email: form.value.email,
    phone: form.value.phone,
    address: form.value.address,
  }

  setCurrentUser(nextUser)
  currentUser.value = nextUser
  message.value = 'Thông tin khách hàng đã được cập nhật.'
}
</script>

<template>
  <section class="py-5">
    <div class="container">
      <div class="row g-4">
        <div class="col-lg-4">
          <div class="card border-0 shadow-sm p-4 rounded-4 h-100">
            <p class="text-success fw-semibold mb-2">Tài khoản</p>
            <h1 class="h3 fw-bold">Thông tin khách hàng</h1>
            <p class="text-muted mb-4">Cập nhật địa chỉ giao hàng và thông tin liên hệ để trải nghiệm mua sắm trơn tru hơn.</p>

            <div v-if="currentUser" class="mb-3">
              <div class="bg-light rounded-3 p-3 mb-3">
                <strong>{{ currentUser.name }}</strong>
                <p class="text-muted mb-0">{{ currentUser.email }}</p>
              </div>
              <ul class="list-unstyled small text-muted mb-0">
                <li><i class="bi bi-telephone me-2"></i>{{ currentUser.phone }}</li>
                <li class="mt-2"><i class="bi bi-geo-alt me-2"></i>{{ currentUser.address }}</li>
              </ul>
            </div>

            <div v-else class="text-center">
              <p class="text-muted">Bạn chưa đăng nhập.</p>
              <RouterLink to="/login" class="btn btn-success rounded-pill px-4">Đăng nhập ngay</RouterLink>
            </div>
          </div>
        </div>

        <div class="col-lg-8">
          <div class="card border-0 shadow-sm rounded-4 p-4">
            <div class="d-flex justify-content-between align-items-center mb-4">
              <div>
                <h2 class="h4 fw-bold mb-1">Cập nhật hồ sơ</h2>
                <p class="text-muted mb-0">Thông tin này sẽ được dùng trong quy trình thanh toán.</p>
              </div>
              <RouterLink to="/cart" class="btn btn-outline-success rounded-pill">Đến giỏ hàng</RouterLink>
            </div>

            <form v-if="currentUser" @submit.prevent="saveProfile" class="row g-3">
              <div class="col-md-6">
                <label class="form-label">Họ và tên</label>
                <input v-model="form.name" type="text" class="form-control" />
              </div>
              <div class="col-md-6">
                <label class="form-label">Email</label>
                <input v-model="form.email" type="email" class="form-control" />
              </div>
              <div class="col-md-6">
                <label class="form-label">Số điện thoại</label>
                <input v-model="form.phone" type="tel" class="form-control" />
              </div>
              <div class="col-md-6">
                <label class="form-label">Địa chỉ</label>
                <input v-model="form.address" type="text" class="form-control" />
              </div>

              <div class="col-12">
                <div v-if="message" class="alert alert-success py-2 mb-0">{{ message }}</div>
              </div>

              <div class="col-12">
                <button type="submit" class="btn btn-success rounded-pill px-4">Lưu thông tin</button>
              </div>
            </form>

            <div v-else class="alert alert-warning">
              Vui lòng đăng nhập để xem và chỉnh sửa thông tin khách hàng.
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
