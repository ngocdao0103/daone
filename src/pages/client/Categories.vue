<script setup>
import { categories } from '../../data/catalog'
import { getProductsByCategory } from '../../data/catalog'
</script>

<template>
  <section class="py-5">
    <div class="container">
      <div class="text-center mb-5">
        <p class="text-success fw-semibold mb-2">Danh mục nổi bật</p>
        <h1 class="fw-bold">Tìm dòng sản phẩm phù hợp với bạn</h1>
        <p class="text-muted mx-auto" style="max-width: 640px;">
          Khám phá các nhóm sản phẩm chính của cửa hàng với thông tin ngắn gọn và lời kêu gọi hành động.
        </p>
      </div>

      <div class="row g-4">
        <div v-for="category in categories" :key="category.slug" class="col-lg-4 col-md-6">
          <div class="category-card card h-100 border-0 shadow-sm p-4">
            <div class="d-flex justify-content-between align-items-center mb-3">
              <span class="display-6">{{ category.icon }}</span>
              <span class="badge bg-success-subtle text-success">{{ getProductsByCategory(category.slug).length }} sản phẩm</span>
            </div>
            <h3 class="h4 fw-bold">{{ category.name }}</h3>
            <p class="text-muted mb-4">{{ category.description }}</p>
            <RouterLink
              :to="{ path: '/products', query: { category: category.slug } }"
              class="btn btn-outline-success rounded-pill px-4"
            >
              Xem sản phẩm
            </RouterLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.category-card {
  border-radius: 24px;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.category-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 18px 40px rgba(18, 58, 41, 0.12) !important;
}

.badge {
  border-radius: 999px;
}
</style>
