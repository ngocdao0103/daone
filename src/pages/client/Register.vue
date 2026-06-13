<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { registerUser, setCurrentUser } from '../../utils/storage'

const router = useRouter()
const form = ref({
  name: '',
  email: '',
  phone: '',
  address: '',
  password: '',
  confirmPassword: '',
})
const message = ref('')

function submitRegister() {
  if (!form.value.name || !form.value.email || !form.value.phone || !form.value.address || !form.value.password) {
    message.value = 'Vui lòng điền đầy đủ thông tin.'
    return
  }

  if (form.value.password !== form.value.confirmPassword) {
    message.value = 'Mật khẩu xác nhận không khớp.'
    return
  }

  try {
    const user = registerUser({
      name: form.value.name,
      email: form.value.email,
      phone: form.value.phone,
      address: form.value.address,
      password: form.value.password,
    })

    setCurrentUser({
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      address: user.address,
    })

    message.value = 'Đăng ký thành công. Chuyển đến trang thông tin cá nhân.'
    setTimeout(() => router.push('/profile'), 800)
  } catch (error) {
    message.value = error.message
  }
}
</script>

<template>
  <section class="py-5">
    <div class="container">
      <div class="row justify-content-center">
        <div class="col-lg-8">
          <div class="card border-0 shadow-sm rounded-4 p-4 p-md-5">
            <div class="text-center mb-4">
              <p class="text-success fw-semibold mb-2">Tạo tài khoản</p>
              <h1 class="fw-bold mb-2">Đăng ký để trải nghiệm mua sắm nhanh hơn</h1>
              <p class="text-muted mb-0">Thông tin đăng nhập của bạn sẽ được lưu trên trình duyệt để sử dụng trong phiên demo.</p>
            </div>

            <form @submit.prevent="submitRegister" class="row g-3">
              <div class="col-md-6">
                <label class="form-label">Họ và tên</label>
                <input v-model="form.name" type="text" class="form-control" placeholder="Nguyễn Văn A" />
              </div>
              <div class="col-md-6">
                <label class="form-label">Email</label>
                <input v-model="form.email" type="email" class="form-control" placeholder="name@example.com" />
              </div>
              <div class="col-md-6">
                <label class="form-label">Số điện thoại</label>
                <input v-model="form.phone" type="tel" class="form-control" placeholder="0909 123 456" />
              </div>
              <div class="col-md-6">
                <label class="form-label">Địa chỉ nhận hàng</label>
                <input v-model="form.address" type="text" class="form-control" placeholder="123 Nguyễn Văn Linh" />
              </div>
              <div class="col-md-6">
                <label class="form-label">Mật khẩu</label>
                <input v-model="form.password" type="password" class="form-control" placeholder="Tối thiểu 6 ký tự" />
              </div>
              <div class="col-md-6">
                <label class="form-label">Xác nhận mật khẩu</label>
                <input v-model="form.confirmPassword" type="password" class="form-control" placeholder="Nhập lại mật khẩu" />
              </div>

              <div class="col-12">
                <div v-if="message" class="alert" :class="message.includes('thành công') ? 'alert-success' : 'alert-warning'">
                  {{ message }}
                </div>
              </div>

              <div class="col-12 d-flex gap-2 flex-wrap">
                <button type="submit" class="btn btn-success rounded-pill px-4">Đăng ký</button>
                <RouterLink to="/login" class="btn btn-outline-secondary rounded-pill px-4">Đã có tài khoản?</RouterLink>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
