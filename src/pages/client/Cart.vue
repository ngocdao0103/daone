<script setup>
import { computed, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { formatCurrency } from '../../data/catalog'
import { clearCart, getCart, saveCart, isAuthenticated } from '../../utils/storage'

const cart = ref(getCart())
const message = ref('')

const refreshCart = () => {
  cart.value = getCart()
}

onMounted(() => {
  refreshCart()
  window.addEventListener('cart-updated', refreshCart)
})

const subtotal = computed(() =>
  cart.value.reduce((total, item) => total + item.price * item.quantity, 0)
)

const shipping = computed(() => (subtotal.value > 0 ? 30000 : 0))
const total = computed(() => subtotal.value + shipping.value)

function updateQuantity(productId, delta) {
  const nextCart = cart.value
    .map((item) =>
      item.id === productId
        ? {
            ...item,
            quantity: Math.max(1, item.quantity + delta),
          }
        : item
    )
    .filter((item) => item.quantity > 0)

  saveCart(nextCart)
  cart.value = nextCart
}

function removeItem(productId) {
  const nextCart = cart.value.filter((item) => item.id !== productId)
  saveCart(nextCart)
  cart.value = nextCart
}

function checkout() {
  if (!cart.value.length) {
    message.value = 'Giỏ hàng của bạn đang trống.'
    return
  }

  if (!isAuthenticated()) {
    message.value = 'Vui lòng đăng nhập để tiếp tục đặt hàng.'
    return
  }

  message.value = 'Đặt hàng thành công! Cảm ơn bạn đã mua sắm tại cửa hàng.'
  clearCart()
  cart.value = []
}
</script>

<template>
  <section class="py-5">
    <div class="container">
      <div class="row g-4 align-items-start">
        <div class="col-lg-8">
          <div class="d-flex justify-content-between align-items-center mb-4">
            <div>
              <p class="text-success fw-semibold mb-2">Giỏ hàng</p>
              <h1 class="fw-bold mb-1">Tóm tắt đơn mua</h1>
              <p class="text-muted mb-0">Kiểm tra sản phẩm, số lượng và tổng thanh toán trước khi đặt hàng.</p>
            </div>
            <RouterLink to="/products" class="btn btn-outline-success rounded-pill">
              Tiếp tục mua sắm
            </RouterLink>
          </div>

          <div v-if="!cart.length" class="card border-0 shadow-sm p-4 text-center">
            <h3 class="h5 fw-bold">Giỏ hàng trống</h3>
            <p class="text-muted mb-4">Bạn chưa thêm sản phẩm nào. Hãy khám phá bộ sưu tập để bắt đầu mua sắm.</p>
            <RouterLink to="/products" class="btn btn-success rounded-pill px-4">
              Xem sản phẩm
            </RouterLink>
          </div>

          <div v-else class="d-flex flex-column gap-3">
            <div v-for="item in cart" :key="item.id" class="card border-0 shadow-sm p-3">
              <div class="row g-3 align-items-center">
                <div class="col-md-3">
                  <img :src="item.image" :alt="item.name" class="img-fluid rounded-3 cart-image" />
                </div>
                <div class="col-md-5">
                  <h3 class="h5 fw-bold mb-1">{{ item.name }}</h3>
                  <p class="text-muted mb-2">{{ item.category }}</p>
                  <p class="fw-semibold text-success mb-0">{{ formatCurrency(item.price) }}</p>
                </div>
                <div class="col-md-4">
                  <div class="d-flex align-items-center justify-content-between mb-3">
                    <div class="btn-group" role="group">
                      <button class="btn btn-outline-secondary" @click="updateQuantity(item.id, -1)">−</button>
                      <span class="px-3 py-2 fw-semibold">{{ item.quantity }}</span>
                      <button class="btn btn-outline-secondary" @click="updateQuantity(item.id, 1)">+</button>
                    </div>
                    <button class="btn btn-outline-danger" @click="removeItem(item.id)">
                      <i class="bi bi-trash"></i>
                    </button>
                  </div>
                  <div class="text-end">
                    <strong>{{ formatCurrency(item.price * item.quantity) }}</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="col-lg-4">
          <div class="card border-0 shadow-sm p-4 sticky-top" style="top: 1rem;">
            <h2 class="h4 fw-bold mb-3">Thanh toán</h2>
            <div class="d-flex justify-content-between mb-2">
              <span class="text-muted">Tạm tính</span>
              <span>{{ formatCurrency(subtotal) }}</span>
            </div>
            <div class="d-flex justify-content-between mb-2">
              <span class="text-muted">Phí vận chuyển</span>
              <span>{{ formatCurrency(shipping) }}</span>
            </div>
            <div class="d-flex justify-content-between border-top pt-3 mb-4">
              <strong>Tổng cộng</strong>
              <strong class="text-success">{{ formatCurrency(total) }}</strong>
            </div>

            <div v-if="message" class="alert alert-info py-2">{{ message }}</div>

            <button class="btn btn-success w-100 rounded-pill mb-3" @click="checkout">
              Đặt hàng ngay
            </button>
            <div v-if="!isAuthenticated()" class="text-center">
              <p class="text-muted small mb-2">Bạn cần đăng nhập trước khi đặt hàng.</p>
              <RouterLink to="/login" class="btn btn-outline-success w-100 rounded-pill">Đăng nhập</RouterLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cart-image {
  width: 100%;
  height: 130px;
  object-fit: cover;
}

.btn-group .btn {
  min-width: 42px;
}
</style>
