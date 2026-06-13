<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { useRouter } from 'vue-router'
import { clearCurrentUser, getCart, getCurrentUser } from '../../utils/storage'

const router = useRouter()
const cartCount = ref(getCart().length)
const currentUser = ref(getCurrentUser())
const searchQuery = ref('')

const refreshState = () => {
  cartCount.value = getCart().length
  currentUser.value = getCurrentUser()
}

onMounted(() => {
  refreshState()
  window.addEventListener('cart-updated', refreshState)
  window.addEventListener('auth-updated', refreshState)
})

onBeforeUnmount(() => {
  window.removeEventListener('cart-updated', refreshState)
  window.removeEventListener('auth-updated', refreshState)
})

function handleSearch() {
  if (searchQuery.value.trim()) {
    localStorage.setItem('searchQuery', searchQuery.value)
    router.push(`/products?q=${encodeURIComponent(searchQuery.value)}`)
    searchQuery.value = ''
  }
}

function logout() {
  clearCurrentUser()
  refreshState()
  router.push('/login')
}
</script>

<template>
  <nav class="navbar navbar-expand-lg navbar-light bg-light shadow-sm header-navbar">
    <div class="container-fluid px-3 px-lg-4">
      <RouterLink to="/" class="navbar-brand fs-4 fw-bold text-success">
        Milkteacoffee
      </RouterLink>

      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent">
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="navbarSupportedContent">
        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
          <li class="nav-item">
            <RouterLink to="/" class="nav-link">
              <i class="bi bi-house me-2"></i>
              Home
            </RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink to="/products" class="nav-link">
              <i class="bi bi-view-list me-2"></i>
              Sản phẩm
            </RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink to="/categories" class="nav-link">
              <i class="bi bi-tag me-2"></i>
              Danh mục
            </RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink to="/about" class="nav-link">
              <i class="bi bi-person-lines-fill me-2"></i>
              Về chúng tôi
            </RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink to="/contact" class="nav-link">
              <i class="bi bi-headset me-2"></i>
              Liên hệ
            </RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink to="/admin" class="nav-link">
              <i class="bi bi-speedometer2 me-2"></i>
              Admin
            </RouterLink>
          </li>
        </ul>

        <div class="d-flex align-items-center gap-3">
          <div class="search-wrapper d-none d-lg-flex">
            <form @submit.prevent="handleSearch" class="d-flex align-items-center">
              <input
                v-model="searchQuery"
                type="text"
                class="form-control form-control-sm search-input"
                placeholder="Tìm kiếm sản phẩm..."
                aria-label="Tìm kiếm"
              />
              <button type="submit" class="btn btn-search">
                <i class="bi bi-search"></i>
              </button>
            </form>
          </div>

          <RouterLink to="/cart" class="nav-link position-relative p-2">
            <i class="bi bi-cart3 fs-5 text-success"></i>
            <span v-if="cartCount" class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-success">
              {{ cartCount }}
            </span>
          </RouterLink>

          <div v-if="currentUser" class="">
            <a class="nav-link dropdown-toggle d-flex align-items-center" href="#" role="button" data-bs-toggle="dropdown">
              <img src="https://i.pinimg.com/736x/5b/11/1a/5b111acb80f942a5092c9f66e860ffdf.jpg" alt="User avatar" class="rounded-circle me-2" width="32" height="32" />
              {{ currentUser.name }}
            </a>
            <ul class="dropdown-menu dropdown-menu-end">
              <li>
                <RouterLink to="/profile" class="dropdown-item">
                  <i class="bi bi-person me-2"></i>
                  Thông tin khách hàng
                </RouterLink>
              </li>
              <li>
                <RouterLink to="/cart" class="dropdown-item">
                  <i class="bi bi-cart me-2"></i>
                  Giỏ hàng
                </RouterLink>
              </li>
              <li><hr class="dropdown-divider" /></li>
              <li>
                <button class="dropdown-item text-danger" @click="logout">
                  <i class="bi bi-box-arrow-right me-2"></i>
                  Đăng xuất
                </button>
              </li>
            </ul>
          </div>

          <div v-else class="d-flex gap-2">
            <RouterLink to="/login" class="btn btn-outline-success rounded-pill px-3">
              Đăng nhập
            </RouterLink>
            <RouterLink to="/register" class="btn btn-success rounded-pill px-3">
              Đăng ký
            </RouterLink>
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.search-wrapper {
  position: relative;
}

.search-wrapper form {
  display: flex;
  align-items: center;
  background: #f8f9fa;
  border-radius: 1.5rem;
  border: 1px solid #e9ecef;
  padding: 0.25rem;
  transition: all 0.3s ease;
}

.search-wrapper form:focus-within {
  border-color: #198754;
  box-shadow: 0 0 0 0.2rem rgba(25, 135, 84, 0.15);
}

.search-input {
  border: none;
  background: transparent;
  padding: 0.5rem 1rem;
  min-width: 200px;
  font-size: 0.95rem;
}

.search-input::placeholder {
  color: #6c757d;
}

.search-input:focus {
  outline: none;
  box-shadow: none;
}

.btn-search {
  background: transparent;
  border: none;
  color: #198754;
  padding: 0.5rem 0.75rem;
  cursor: pointer;
  transition: color 0.2s ease;
}

.btn-search:hover {
  color: #0f8a56;
}

@media (max-width: 991.98px) {
  .search-wrapper {
    width: 100%;
    margin-top: 1rem;
  }

  .search-wrapper form {
    width: 100%;
  }

  .search-input {
    min-width: 100%;
  }
}

.header-navbar {
  padding: 0.875rem 0;
  min-height: auto;
}

.header-navbar .navbar-brand {
  font-size: 1.35rem !important;
  font-weight: 700;
  white-space: nowrap;
  letter-spacing: -0.5px;
  margin-right: 1.5rem;
}

.header-navbar .navbar-nav {
  gap: 0.25rem;
}

.header-navbar .navbar-nav .nav-link {
  padding: 0.5rem 0.75rem !important;
  font-size: 0.95rem;
  white-space: nowrap;
  transition: color 0.2s ease;
}

.header-navbar .navbar-nav .nav-link:hover {
  color: #198754 !important;
}

.header-navbar .navbar-nav .nav-link i {
  font-size: 0.9rem;
}

.header-navbar .btn {
  padding: 0.4rem 0.9rem;
  font-size: 0.9rem;
  white-space: nowrap;
}

.search-input {
  font-size: 0.88rem;
}

@media (max-width: 1199.98px) {
  .header-navbar .navbar-nav .nav-link i {
    margin-right: 0.25rem !important;
  }

  .header-navbar .navbar-nav .nav-link {
    padding: 0.4rem 0.5rem !important;
    font-size: 0.9rem;
  }
}

@media (max-width: 991.98px) {
  .header-navbar {
    padding: 0.75rem 0;
  }

  .header-navbar .navbar-brand {
    font-size: 1.25rem !important;
    margin-right: 1rem;
  }

  .navbar-nav {
    padding-top: 0.75rem;
  }

  .search-wrapper {
    width: 100%;
    margin-top: 0.75rem;
  }

  .search-wrapper form {
    width: 100%;
  }

  .search-input {
    min-width: 100%;
  }
}
</style>