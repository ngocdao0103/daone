<template>
  <section class="login-page d-flex align-items-center min-vh-100 py-5">
    <div class="container">
      <div class="row justify-content-center">
        <div class="col-md-8 col-lg-6 col-xl-5">
          <div class="card shadow-sm border-0 rounded-4">
            <div class="card-body p-4">
              <div class="text-center mb-4">
                <p class="text-success fw-semibold mb-2">Milkteacoffee</p>
                <h2 class="h4 mb-2">Đăng nhập</h2>
                <p class="text-muted mb-0">Nhập email và mật khẩu để tiếp tục mua sắm.</p>
              </div>

              <form @submit.prevent="submitLogin">
                <div class="mb-3">
                  <label for="email" class="form-label">Email</label>
                  <input id="email" type="email" class="form-control" v-model="email" placeholder="name@example.com" required />
                </div>

                <div class="mb-3">
                  <label for="password" class="form-label">Mật khẩu</label>
                  <input id="password" type="password" class="form-control" v-model="password" placeholder="Nhập mật khẩu" required />
                </div>

                <div v-if="message" class="alert" :class="message.includes('thành công') ? 'alert-success' : 'alert-warning'" role="alert">
                  {{ message }}
                </div>

                <button type="submit" class="btn btn-success w-100 mt-3">Đăng nhập</button>
              </form>

              <div class="text-center mt-4">
                <p class="text-muted mb-2">Chưa có tài khoản?</p>
                <RouterLink to="/register" class="btn btn-outline-success w-100">Đăng ký ngay</RouterLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { loginUser } from '../utils/storage'

const router = useRouter()
const email = ref('')
const password = ref('')
const message = ref('')

function submitLogin() {
  if (!email.value || !password.value) {
    message.value = 'Vui lòng điền email và mật khẩu.'
    return
  }

  const user = loginUser(email.value, password.value)

  if (!user) {
    message.value = 'Email hoặc mật khẩu không đúng.'
    return
  }

  message.value = 'Đăng nhập thành công. Chuyển hướng về trang chủ...'
  setTimeout(() => {
    router.push('/')
  }, 700)
}
</script>

<style scoped>
.login-page {
  background: linear-gradient(135deg, #f8f9fa 0%, #e9f7ef 100%);
}

.card {
  min-height: 420px;
}

.card-body {
  min-height: 100%;
}

@media (max-width: 576px) {
  .login-page {
    padding-top: 3rem;
    padding-bottom: 3rem;
  }
}
</style>