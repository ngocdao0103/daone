<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { getProductById, formatCurrency } from '../../data/catalog'
import { getCart, saveCart } from '../../utils/storage'

const route = useRoute()
const qty = ref(1)
const message = ref('')

const product = computed(() => getProductById(route.params.id))

function increase() {
  qty.value += 1
}

function decrease() {
  if (qty.value > 1) {
    qty.value -= 1
  }
}

function addToCart() {
  if (!product.value) {
    return
  }

  const currentCart = getCart()
  const existing = currentCart.find((item) => item.id === product.value.id)

  const nextCart = existing
    ? currentCart.map((item) =>
        item.id === product.value.id ? { ...item, quantity: item.quantity + qty.value } : item
      )
    : [...currentCart, { ...product.value, quantity: qty.value }]

  saveCart(nextCart)
  message.value = `${qty.value} x ${product.value.name} đã được thêm vào giỏ hàng.`
}
</script>

<template>
  <div class="container py-5">
    <div v-if="product" class="row g-5 align-items-center">
      <div class="col-lg-6">
        <img :src="product.image" :alt="product.name" class="product-image" />
      </div>

      <div class="col-lg-6">
        <span class="badge bg-success mb-3">{{ product.category }}</span>
        <div class="rating mb-3">
          ⭐ {{ product.rating }}.0
          <span class="text-muted">({{ product.stock }} sản phẩm sẵn có)</span>
        </div>

        <h1 class="fw-bold mb-3">{{ product.name }}</h1>
        <p class="text-muted fs-5">{{ product.description }}</p>

        <p class="fw-semibold mb-2">Điểm nổi bật</p>
        <ul class="feature-list">
          <li v-for="feature in product.features" :key="feature">✔ {{ feature }}</li>
        </ul>

        <h2 class="text-success fw-bold mt-4">{{ formatCurrency(product.price) }}</h2>

        <div class="mt-4">
          <p class="mb-2 fw-semibold">Số lượng</p>
          <div class="qty-box">
            <button class="btn btn-outline-secondary" @click="decrease">-</button>
            <div class="qty-number">{{ qty }}</div>
            <button class="btn btn-outline-secondary" @click="increase">+</button>
          </div>
          <p class="text-muted mt-2 mb-0">Còn {{ product.stock }} sản phẩm trong kho.</p>
        </div>

        <div v-if="message" class="alert alert-success mt-4 py-2">{{ message }}</div>

        <div class="mt-4 d-flex gap-2 flex-wrap">
          <button type="button" class="btn btn-success" @click="addToCart">
            🛒 Thêm {{ qty }} vào giỏ
          </button>
          <RouterLink to="/products" class="btn btn-outline-dark">
            ← Quay lại
          </RouterLink>
        </div>
      </div>
    </div>

    <div v-else class="text-center py-5">
      <div class="alert alert-danger">Không tìm thấy sản phẩm.</div>
      <RouterLink to="/products" class="btn btn-outline-dark">
        ← Quay lại danh sách
      </RouterLink>
    </div>
  </div>
</template>

<style scoped>
.product-image {
  width: 100%;
  height: 650px;
  object-fit: cover;
  border-radius: 24px;
}

.rating {
  color: #f4b400;
  font-size: 18px;
}

.feature-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.feature-list li {
  margin-bottom: 10px;
  font-size: 18px;
}

.qty-box {
  display: flex;
  align-items: center;
  width: fit-content;
}

.qty-number {
  width: 70px;
  height: 46px;
  border-top: 1px solid #ced4da;
  border-bottom: 1px solid #ced4da;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 18px;
}

.btn-outline-secondary {
  width: 46px;
  height: 46px;
}

@media (max-width: 768px) {
  .product-image {
    height: 350px;
  }
}
</style>
