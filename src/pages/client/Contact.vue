
<script setup>
import { ref } from 'vue'
import Banner from './Banner.vue'

const formData = ref({
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
})

const submitted = ref(false)

const handleSubmit = () => {
  if (formData.value.name && formData.value.email && formData.value.message) {
    submitted.value = true

    setTimeout(() => {
      formData.value = {
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      }
      submitted.value = false
    }, 3000)
  }
}
</script>

<template>
  <div class="container">
    <Banner />

    <div class="mt-5">
      <h2 class="mb-4 text-center">LIÊN HỆ</h2>
      <p class="text-center text-muted mb-5">
        Bạn có câu hỏi? Chúng tôi rất vui được lắng nghe. Hãy gửi tin nhắn cho chúng tôi và đội ngũ sẽ phản hồi sớm nhất.
      </p>
    </div>

    <div class="mb-5">
      <div class="row">
        <div class="col-lg-8 col-md-12">
          <div class="card shadow-sm p-4">
            <h4 class="mb-4">Gửi tin nhắn cho chúng tôi</h4>

            <div v-if="submitted" class="alert alert-success mb-4">
              Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi lại trong thời gian sớm nhất.
            </div>

            <form @submit.prevent="handleSubmit">
              <div class="mb-3">
                <label for="name" class="form-label">Họ và tên</label>
                <input
                  id="name"
                  v-model="formData.name"
                  type="text"
                  class="form-control"
                  placeholder="Nhập họ và tên"
                  required
                />
              </div>

              <div class="mb-3">
                <label for="email" class="form-label">Email</label>
                <input
                  id="email"
                  v-model="formData.email"
                  type="email"
                  class="form-control"
                  placeholder="Nhập email"
                  required
                />
              </div>

              <div class="mb-3">
                <label for="phone" class="form-label">Số điện thoại</label>
                <input
                  id="phone"
                  v-model="formData.phone"
                  type="tel"
                  class="form-control"
                  placeholder="Nhập số điện thoại"
                />
              </div>

              <div class="mb-3">
                <label for="subject" class="form-label">Chủ đề</label>
                <input
                  id="subject"
                  v-model="formData.subject"
                  type="text"
                  class="form-control"
                  placeholder="Nhập chủ đề"
                />
              </div>

              <div class="mb-3">
                <label for="message" class="form-label">Nội dung</label>
                <textarea
                  id="message"
                  v-model="formData.message"
                  class="form-control"
                  rows="5"
                  placeholder="Nhập nội dung tin nhắn"
                  required
                ></textarea>
              </div>

              <button type="submit" class="btn btn-success w-100">
                Gửi tin nhắn
              </button>
            </form>
          </div>
        </div>

        <div class="col-lg-4 col-md-12 mt-4 mt-lg-0">
          <div class="card shadow-sm p-4 mb-3">
            <h5 class="mb-4">
              <i class="bi bi-telephone me-2"></i>Điện thoại
            </h5>
            <p class="text-muted">
              <strong>+84 (0) 123 456 789</strong>
            </p>
            <p class="text-muted small">
              Thứ Hai - Thứ Sáu, 9:00 - 18:00
            </p>
          </div>

          <div class="card shadow-sm p-4 mb-3">
            <h5 class="mb-4">
              <i class="bi bi-envelope me-2"></i>Email
            </h5>
            <p class="text-muted">
              <strong>info@milkteacoffee.com</strong>
            </p>
            <p class="text-muted small">
              Chúng tôi sẽ phản hồi trong vòng 24 giờ.
            </p>
          </div>

          <div class="card shadow-sm p-4">
            <h5 class="mb-4">
              <i class="bi bi-geo-alt me-2"></i>Địa chỉ
            </h5>
            <p class="text-muted">
              <strong>123 Coffee Street<br />
              Đà Nẵng, Việt Nam</strong>
            </p>
            <p class="text-muted small mt-2">
              <a href="#" class="text-success text-decoration-none">Xem bản đồ</a>
            </p>
          </div>
        </div>
      </div>
    </div>

    <div class="bg-light py-5">
      <div class="mt-5">
        <h4 class="mb-4 text-center">Giờ mở cửa</h4>

        <div class="row">
          <div class="col-md-6">
            <div class="mb-3">
              <p class="mb-1">
                <strong>Thứ Hai - Thứ Sáu</strong>
              </p>
              <p class="text-muted">7:00 - 22:00</p>
            </div>

            <div class="mb-3">
              <p class="mb-1">
                <strong>Thứ Bảy</strong>
              </p>
              <p class="text-muted">8:00 - 23:00</p>
            </div>
          </div>

          <div class="col-md-6">
            <div class="mb-3">
              <p class="mb-1">
                <strong>Chủ Nhật</strong>
              </p>
              <p class="text-muted">8:00 - 22:00</p>
            </div>

            <div class="mb-3">
              <p class="mb-1">
                <strong>Ngày lễ</strong>
              </p>
              <p class="text-muted">Đóng cửa</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.card {
  border: none;
  border-radius: 8px;
}

.form-control:focus {
  border-color: #28a745;
  box-shadow: 0 0 0 0.2rem rgba(40, 167, 69, 0.25);
}

.btn-success:hover {
  background-color: #218838;
  border-color: #1e7e34;
}

.text-success {
  color: #28a745 !important;
}
</style>