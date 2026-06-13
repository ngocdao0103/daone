<script setup>
import Banner from './Banner.vue'
import { categories, featuredProducts, formatCurrency } from '../../data/catalog'
</script>

<template>
  <section class="py-4">
    <div class="container">
      <Banner />

      <div class="row align-items-center py-5 g-4">
        <div class="col-lg-6 text-start">
          <p class="text-success fw-semibold mb-2">Milkteacoffee</p>
          <h1 class="fw-bold mb-3">Giao diện thương mại điện tử cho đồ uống yêu thích</h1>
          <p class="text-muted lead mb-4">
            Khám phá danh mục, chọn sản phẩm phù hợp và theo dõi giỏ hàng ngay trên trang demo.
          </p>
          <div class="d-flex flex-wrap gap-2">
            <RouterLink to="/products" class="btn btn-success rounded-pill px-4">
              Xem sản phẩm
            </RouterLink>
            <RouterLink to="/categories" class="btn btn-outline-success rounded-pill px-4">
              Danh mục
            </RouterLink>
          </div>
        </div>

        <div class="col-lg-6">
          <div class="row g-3">
            <div class="col-6">
              <div class="p-4 rounded-4 stat-card h-100">
                <p class="text-muted mb-1">Sản phẩm</p>
                <h3 class="fw-bold mb-0">{{ featuredProducts.length }}</h3>
              </div>
            </div>
            <div class="col-6">
              <div class="p-4 rounded-4 stat-card h-100">
                <p class="text-muted mb-1">Danh mục</p>
                <h3 class="fw-bold mb-0">{{ categories.length }}</h3>
              </div>
            </div>
            <div class="col-6">
              <div class="p-4 rounded-4 stat-card h-100">
                <p class="text-muted mb-1">Miễn phí giao</p>
                <h3 class="fw-bold mb-0">Từ 300k</h3>
              </div>
            </div>
            <div class="col-6">
              <div class="p-4 rounded-4 stat-card h-100">
                <p class="text-muted mb-1">Hỗ trợ</p>
                <h3 class="fw-bold mb-0">24/7</h3>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="mb-4">
        <div class="d-flex justify-content-between align-items-end gap-3 flex-wrap">
          <div>
            <p class="text-success fw-semibold mb-2">Danh mục nổi bật</p>
            <h2 class="fw-bold mb-0">Khám phá theo nhóm sản phẩm</h2>
          </div>
          <RouterLink to="/categories" class="btn btn-outline-success rounded-pill px-4">
            Xem tất cả danh mục
          </RouterLink>
        </div>

        <div class="row g-4 mt-3">
          <div v-for="category in categories" :key="category.slug" class="col-md-4">
            <div class="card border-0 shadow-sm rounded-4 p-4 h-100 category-card">
              <div class="display-5 mb-3">{{ category.icon }}</div>
              <h3 class="h5 fw-bold">{{ category.name }}</h3>
              <p class="text-muted mb-4">{{ category.description }}</p>
              <RouterLink :to="{ path: '/products', query: { category: category.slug } }" class="btn btn-success rounded-pill px-4">
                Xem {{ category.name }}
              </RouterLink>
            </div>
          </div>
        </div>
      </div>

      <div class="mt-5">
        <div class="d-flex justify-content-between align-items-end gap-3 flex-wrap mb-3">
          <div>
            <p class="text-success fw-semibold mb-2">Sản phẩm nổi bật</p>
            <h2 class="fw-bold mb-0">Tuyển chọn dành cho bạn</h2>
          </div>
          <RouterLink to="/products" class="btn btn-outline-success rounded-pill px-4">
            Xem tất cả
          </RouterLink>
        </div>

        <div class="row g-4">
          <div v-for="product in featuredProducts" :key="product.id" class="col-xl-3 col-lg-4 col-md-6">
            <div class="card h-100 border-0 shadow-sm product-card rounded-4 overflow-hidden">
              <img :src="product.image" :alt="product.name" class="card-img-top product-image" />
              <div class="card-body d-flex flex-column">
                <div class="d-flex justify-content-between align-items-center mb-2">
                  <span class="badge bg-success-subtle text-success">{{ product.category }}</span>
                  <span class="text-warning">⭐ {{ product.rating }}.0</span>
                </div>
                <h3 class="h5 fw-bold">{{ product.name }}</h3>
                <p class="text-muted two-line-ellipsis">{{ product.description }}</p>
                <div class="mt-auto">
                  <div class="d-flex justify-content-between align-items-center mb-3">
                    <strong class="text-success">{{ formatCurrency(product.price) }}</strong>
                    <small class="text-muted">Còn {{ product.stock }}</small>
                  </div>
                  <RouterLink :to="`/products/${product.id}`" class="btn btn-success w-100 rounded-pill">
                    Xem chi tiết
                  </RouterLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.stat-card {
  background: linear-gradient(135deg, #f1fff6 0%, #ffffff 100%);
}

.category-card {
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.category-card:hover,
.product-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 18px 40px rgba(15, 49, 37, 0.15) !important;
}

.product-image {
  height: 220px;
  object-fit: cover;
}

.two-line-ellipsis {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  overflow: hidden;
  -webkit-line-clamp: 2;
}
</style>