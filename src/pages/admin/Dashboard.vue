<script setup>
import { computed, ref, onMounted } from 'vue'
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
} from 'chart.js'

import { Line, Doughnut } from 'vue-chartjs'

import { categories, formatCurrency, products } from '../../data/catalog'

ChartJS.register(
  Title,
  Tooltip,
  Legend,
  ArcElement,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement
)

// ========================
// STATS
// ========================

const totalProducts = products.length

const inStock = products.reduce(
  (total, product) => total + product.stock,
  0
)

const topRated = products.filter(
  (product) => product.rating >= 5
).length

const categoryCount = categories.length

const totalRevenue = computed(() =>
  products.reduce(
    (total, product) =>
      total + product.price * product.stock,
    0
  )
)

const averageRating = computed(() =>
  (
    products.reduce(
      (total, product) =>
        total + product.rating,
      0
    ) / products.length
  ).toFixed(1)
)

// ========================
// LOW STOCK
// ========================

const lowStockProducts = computed(() =>
  products
    .filter((product) => product.stock <= 10)
    .sort((a, b) => a.stock - b.stock)
)

// ========================
// TOP PRODUCTS
// ========================

const topRatedProducts = computed(() =>
  [...products]
    .sort(
      (a, b) =>
        b.rating - a.rating ||
        b.stock - a.stock
    )
    .slice(0, 4)
)

// ========================
// CATEGORY SUMMARY
// ========================

const categorySummary = computed(() =>
  categories.map((category) => ({
    ...category,
    count: products.filter(
      (product) =>
        product.categorySlug === category.slug
    ).length,
  }))
)

// ========================
// QUICK LINKS
// ========================

const quickLinks = [
  {
    title: 'Quản lý danh mục',
    icon: 'bi-tags',
    to: '/admin/categories',
    color: 'success',
  },
  {
    title: 'Quản lý sản phẩm',
    icon: 'bi-box-seam',
    to: '/admin/product',
    color: 'primary',
  },
  {
    title: 'Quản lý đơn hàng',
    icon: 'bi-cart-check',
    to: '/admin/orders',
    color: 'warning',
  },
  {
    title: 'Quản lý người dùng',
    icon: 'bi-people',
    to: '/admin/users',
    color: 'danger',
  },
]

// ========================
// CHARTS
// ========================

const lineData = ref({
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  datasets: [
    {
      label: 'Doanh thu',
      data: [120, 180, 160, 240, 200, 260, 320],
      borderColor: '#0d6efd',
      backgroundColor: 'rgba(13,110,253,0.12)',
      fill: true,
      tension: 0.4,
    },
  ],
})

const lineOptions = {
  responsive: true,
  maintainAspectRatio: false,
}

const doughnutData = computed(() => ({
  labels: categorySummary.value.map((item) => item.name),
  datasets: [
    {
      data: categorySummary.value.map((item) => item.count),
      backgroundColor: [
        '#198754',
        '#0d6efd',
        '#ffc107',
        '#dc3545',
        '#6f42c1',
      ],
    },
  ],
}))

// ========================
// DARK MODE
// ========================

const darkMode = ref(false)

const toggleDarkMode = () => {
  darkMode.value = !darkMode.value

  if (darkMode.value) {
    document.body.classList.add('dark-mode')
  } else {
    document.body.classList.remove('dark-mode')
  }
}

onMounted(() => {
  document.body.classList.remove('dark-mode')
})
</script>

<template>
  <section class="admin-page py-4">
    <div class="container-fluid">

      <!-- HERO -->

      <div
        class="dashboard-hero rounded-4 p-4 p-lg-5 mb-4"
      >
        <div
          class="d-flex justify-content-between align-items-center flex-wrap gap-3"
        >
          <div>
            <span class="hero-badge">
              Admin Dashboard
            </span>

            <h1 class="hero-title">
              Chào mừng trở lại, PHNAM
            </h1>

            <p class="hero-desc">
              Tổng quan hệ thống cửa hàng theo thời gian thực.
            </p>
          </div>

          <div class="d-flex gap-2">
            <button
              class="btn btn-light rounded-pill"
              @click="toggleDarkMode"
            >
              <i class="bi bi-moon"></i>
            </button>

            <RouterLink
              to="/admin/product"
              class="btn btn-success rounded-pill"
            >
              Quản lý sản phẩm
            </RouterLink>
          </div>
        </div>
      </div>

      <!-- METRICS -->

      <div class="row g-4 mb-4">

        <div class="col-md-6 col-xl-3">
          <div class="metric-card">
            <div class="metric-icon bg-success-subtle">
              <i class="bi bi-box"></i>
            </div>

            <p>Sản phẩm</p>

            <h2>{{ totalProducts }}</h2>
          </div>
        </div>

        <div class="col-md-6 col-xl-3">
          <div class="metric-card">
            <div class="metric-icon bg-primary-subtle">
              <i class="bi bi-tags"></i>
            </div>

            <p>Danh mục</p>

            <h2>{{ categoryCount }}</h2>
          </div>
        </div>

        <div class="col-md-6 col-xl-3">
          <div class="metric-card">
            <div class="metric-icon bg-warning-subtle">
              <i class="bi bi-archive"></i>
            </div>

            <p>Tồn kho</p>

            <h2>{{ inStock }}</h2>
          </div>
        </div>

        <div class="col-md-6 col-xl-3">
          <div class="metric-card">
            <div class="metric-icon bg-danger-subtle">
              <i class="bi bi-cash-stack"></i>
            </div>

            <p>Doanh thu</p>

            <h2>
              {{ formatCurrency(totalRevenue) }}
            </h2>
          </div>
        </div>

      </div>

      <!-- CHART -->

      <div class="row g-4 mb-4">

        <div class="col-lg-8">
          <div class="dashboard-panel">
            <div
              class="d-flex justify-content-between align-items-center mb-4"
            >
              <div>
                <p class="text-muted mb-1">
                  Thống kê
                </p>

                <h3 class="fw-bold">
                  Doanh thu tuần
                </h3>
              </div>

              <span class="badge bg-primary">
                7 ngày
              </span>
            </div>

            <div style="height: 350px">
              <Line
                :data="lineData"
                :options="lineOptions"
              />
            </div>
          </div>
        </div>

        <div class="col-lg-4">
          <div class="dashboard-panel">
            <p class="text-muted mb-1">
              Danh mục
            </p>

            <h3 class="fw-bold mb-4">
              Phân bổ sản phẩm
            </h3>

            <div style="height: 320px">
              <Doughnut :data="doughnutData" />
            </div>
          </div>
        </div>

      </div>

      <!-- QUICK LINKS -->

      <div class="row g-4 mb-4">

        <div class="col-lg-4">
          <div class="dashboard-panel h-100">
            <h3 class="fw-bold mb-4">
              Truy cập nhanh
            </h3>

            <div class="d-flex flex-column gap-3">

              <RouterLink
                v-for="link in quickLinks"
                :key="link.title"
                :to="link.to"
                class="quick-link"
              >
                <div class="d-flex gap-3">
                  <div class="quick-icon">
                    <i :class="`bi ${link.icon}`"></i>
                  </div>

                  <div>
                    <h5 class="mb-1">
                      {{ link.title }}
                    </h5>

                    <small class="text-muted">
                      Quản trị dữ liệu hệ thống
                    </small>
                  </div>
                </div>
              </RouterLink>

            </div>
          </div>
        </div>

        <!-- LOW STOCK -->

        <div class="col-lg-8">
          <div class="dashboard-panel">
            <div
              class="d-flex justify-content-between align-items-center mb-4"
            >
              <div>
                <p class="text-muted mb-1">
                  Kho hàng
                </p>

                <h3 class="fw-bold">
                  Sắp hết hàng
                </h3>
              </div>

              <span class="badge bg-warning">
                {{ lowStockProducts.length }}
                sản phẩm
              </span>
            </div>

            <div
              v-for="product in lowStockProducts"
              :key="product.id"
              class="inventory-item"
            >
              <div class="d-flex gap-3 align-items-center">

                <img
                  :src="product.image"
                  class="product-thumb"
                />

                <div class="flex-grow-1">
                  <h5 class="mb-1">
                    {{ product.name }}
                  </h5>

                  <small class="text-muted">
                    {{ product.category }}
                  </small>
                </div>

                <div class="text-end">
                  <div class="fw-bold">
                    {{ product.stock }}
                  </div>

                  <small class="text-muted">
                    {{ formatCurrency(product.price) }}
                  </small>
                </div>

              </div>
            </div>

          </div>
        </div>

      </div>

      <!-- TOP PRODUCTS -->

      <div class="dashboard-panel">
        <div
          class="d-flex justify-content-between align-items-center mb-4"
        >
          <div>
            <p class="text-muted mb-1">
              Nổi bật
            </p>

            <h3 class="fw-bold">
              Top sản phẩm
            </h3>
          </div>

          <span class="badge bg-success">
            Hot Products
          </span>
        </div>

        <div class="row g-4">

          <div
            class="col-md-6 col-xl-3"
            v-for="product in topRatedProducts"
            :key="product.id"
          >
            <div class="featured-card">

              <img
                :src="product.image"
                class="featured-image"
              />

              <div class="mt-3">

                <span class="badge bg-light text-dark mb-2">
                  {{ product.badge }}
                </span>

                <h5>
                  {{ product.name }}
                </h5>

                <p class="text-muted small">
                  {{ product.description }}
                </p>

                <div
                  class="d-flex justify-content-between align-items-center"
                >
                  <span class="fw-bold text-success">
                    {{ formatCurrency(product.price) }}
                  </span>

                  <span>
                    ⭐ {{ product.rating }}
                  </span>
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
.admin-page {
  min-height: 100vh;
}

.dashboard-hero {
  background: linear-gradient(
    135deg,
    #0f8a56,
    #2fbf70
  );

  color: white;

  box-shadow: 0 15px 40px rgba(0,0,0,0.1);
}

.hero-title {
  font-size: 2.4rem;
  font-weight: 700;
}

.hero-desc {
  opacity: 0.8;
}

.hero-badge {
  background: rgba(255,255,255,0.2);

  padding: 8px 16px;

  border-radius: 999px;

  display: inline-block;

  margin-bottom: 15px;
}

.metric-card {
  background: white;

  border-radius: 24px;

  padding: 30px;

  transition: 0.3s;

  box-shadow: 0 10px 30px rgba(0,0,0,0.05);
}

.metric-card:hover {
  transform: translateY(-6px);
}

.metric-card h2 {
  font-weight: 700;
}

.metric-icon {
  width: 60px;
  height: 60px;

  border-radius: 18px;

  display: flex;
  align-items: center;
  justify-content: center;

  margin-bottom: 20px;

  font-size: 1.4rem;
}

.dashboard-panel {
  background: white;

  border-radius: 24px;

  padding: 30px;

  box-shadow: 0 10px 30px rgba(0,0,0,0.05);
}

.quick-link {
  text-decoration: none;

  color: inherit;

  border: 1px solid #eee;

  border-radius: 18px;

  padding: 18px;

  transition: 0.3s;
}

.quick-link:hover {
  transform: translateY(-4px);

  box-shadow: 0 10px 25px rgba(0,0,0,0.08);
}

.quick-icon {
  width: 50px;
  height: 50px;

  border-radius: 14px;

  background: rgba(25,135,84,0.1);

  color: #198754;

  display: flex;
  align-items: center;
  justify-content: center;

  font-size: 1.2rem;
}

.inventory-item {
  padding: 18px;

  border: 1px solid #eee;

  border-radius: 20px;

  margin-bottom: 15px;
}

.product-thumb {
  width: 70px;
  height: 70px;

  border-radius: 18px;

  object-fit: cover;
}

.featured-card {
  background: white;

  border-radius: 24px;

  padding: 20px;

  height: 100%;

  transition: 0.3s;

  box-shadow: 0 10px 30px rgba(0,0,0,0.05);
}

.featured-card:hover {
  transform: translateY(-6px);
}

.featured-image {
  width: 100%;
  height: 220px;

  object-fit: cover;

  border-radius: 20px;
}

:global(body.dark-mode) {
  background: #0f172a;
}

:global(body.dark-mode .dashboard-panel),
:global(body.dark-mode .metric-card),
:global(body.dark-mode .featured-card) {
  background: #1e293b;

  color: white;
}

@media (max-width: 768px) {

  .hero-title {
    font-size: 1.8rem;
  }

  .dashboard-panel,
  .metric-card {
    padding: 20px;
  }

}
</style>