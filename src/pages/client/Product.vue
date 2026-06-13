<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { categories, products, formatCurrency } from '../../data/catalog'
import { getCart, saveCart } from '../../utils/storage'

const route = useRoute()
const search = ref('')
const selectedCategories = ref([])
const priceMin = ref('')
const priceMax = ref('')
const message = ref('')

watch(
  () => route.query.category,
  (value) => {
    if (!value) {
      selectedCategories.value = []
      return
    }

    selectedCategories.value = [String(value)]
  },
  { immediate: true }
)

const filteredProducts = computed(() => {
  return products.filter((product) => {
    const matchSearch = product.name.toLowerCase().includes(search.value.toLowerCase())
    const matchCategory =
      selectedCategories.value.length === 0 || selectedCategories.value.includes(product.categorySlug)
    const matchMin = !priceMin.value || product.price >= Number(priceMin.value)
    const matchMax = !priceMax.value || product.price <= Number(priceMax.value)

    return matchSearch && matchCategory && matchMin && matchMax
  })
})

function clearFilters() {
  search.value = ''
  selectedCategories.value = []
  priceMin.value = ''
  priceMax.value = ''
  message.value = ''
}

function addToCart(product) {
  const currentCart = getCart()
  const exists = currentCart.find((item) => item.id === product.id)

  const nextCart = exists
    ? currentCart.map((item) =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      )
    : [...currentCart, { ...product, quantity: 1 }]

  saveCart(nextCart)
  message.value = `${product.name} đã được thêm vào giỏ hàng.`
}
</script>

<template>
  <div class="container py-4">
    <div class="row g-4">
      <div class="col-xl-3 col-lg-4">
        <div class="card shadow-sm border-0 mb-4 sidebar-card">
          <div class="card-header bg-success text-white fw-semibold">🔍 Tìm kiếm</div>
          <div class="card-body">
            <input type="text" class="form-control" placeholder="Tìm sản phẩm" v-model="search" />
          </div>
        </div>

        <div class="card shadow-sm border-0 mb-4 sidebar-card">
          <div class="card-header bg-success text-white fw-semibold">📁 Danh mục</div>
          <div class="card-body">
            <div v-for="category in categories" :key="category.slug" class="form-check mb-2">
              <input class="form-check-input" type="checkbox" :id="category.slug" :value="category.slug" v-model="selectedCategories" />
              <label class="form-check-label" :for="category.slug">{{ category.name }}</label>
            </div>
          </div>
        </div>

        <div class="card shadow-sm border-0 mb-4 sidebar-card">
          <div class="card-header bg-success text-white fw-semibold">💰 Giá</div>
          <div class="card-body">
            <div class="row g-2">
              <div class="col-6">
                <input type="number" class="form-control" placeholder="Từ" v-model="priceMin" />
              </div>
              <div class="col-6">
                <input type="number" class="form-control" placeholder="Đến" v-model="priceMax" />
              </div>
            </div>
          </div>
        </div>

        <button class="btn btn-outline-secondary w-100 rounded-pill" @click="clearFilters">
          Xóa bộ lọc
        </button>
      </div>

      <div class="col-xl-9 col-lg-8">
        <div class="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
          <div>
            <p class="text-success fw-semibold mb-1">Bộ sưu tập sản phẩm</p>
            <h1 class="h3 fw-bold mb-0">Khám phá sản phẩm</h1>
          </div>
          <RouterLink to="/categories" class="btn btn-outline-success rounded-pill px-4">
            Xem danh mục
          </RouterLink>
        </div>

        <div v-if="message" class="alert alert-success py-2">{{ message }}</div>

        <div v-if="filteredProducts.length" class="row g-4">
          <div v-for="product in filteredProducts" :key="product.id" class="col-xl-4 col-md-6">
            <div class="card h-100 border-0 shadow-sm product-card rounded-4 overflow-hidden">
              <img :src="product.image" :alt="product.name" class="card-img-top product-image" />
              <div class="card-body d-flex flex-column">
                <div class="d-flex justify-content-between align-items-center mb-2">
                  <span class="badge bg-success-subtle text-success">{{ product.category }}</span>
                  <small class="text-warning">⭐ {{ product.rating }}.0</small>
                </div>
                <h3 class="h5 fw-bold">{{ product.name }}</h3>
                <p class="text-muted two-line-ellipsis mb-3">{{ product.description }}</p>
                <div class="mt-auto">
                  <div class="d-flex justify-content-between align-items-center mb-3">
                    <strong class="text-success">{{ formatCurrency(product.price) }}</strong>
                    <small class="text-muted">Còn {{ product.stock }}</small>
                  </div>
                  <div class="d-flex gap-2">
                    <RouterLink :to="`/products/${product.id}`" class="btn btn-outline-secondary flex-grow-1 rounded-pill">
                      Chi tiết
                    </RouterLink>
                    <button class="btn btn-success flex-grow-1 rounded-pill" @click="addToCart(product)">
                      🛒 Thêm
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div v-else class="alert alert-warning">
          Không tìm thấy sản phẩm phù hợp với bộ lọc hiện tại.
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.product-image {
  height: 220px;
  object-fit: cover;
}

.product-card {
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.product-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 18px 38px rgba(15, 49, 37, 0.15) !important;
}

.sidebar-card {
  border-radius: 20px;
}

.two-line-ellipsis {
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}
</style>