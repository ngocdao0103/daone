<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { getCurrentUser } from '../../utils/storage'

const router = useRouter()
const currentUser = ref(getCurrentUser())

onMounted(() => {
  currentUser.value = getCurrentUser()
})
</script>

<template>
  <header class="admin-header navbar navbar-expand-lg navbar-dark px-3 py-3">
    <div class="container-fluid">
      <div class="d-flex align-items-center gap-3 flex-grow-1">
        <div class="brand-section d-flex align-items-center">
          <div class="brand-icon">
            <i class="bi bi-speedometer2"></i>
          </div>
          <div>
            <div class="brand-title">Quản lý cửa hàng</div>
            <div class="brand-subtitle">Admin Panel</div>
          </div>
        </div>
      </div>

      <button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#adminTopbar">
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="adminTopbar">
        <ul class="navbar-nav ms-auto align-items-center gap-2">
          <li class="nav-item">
            <RouterLink to="/" class="btn btn-outline-light rounded-pill px-3 py-2 d-flex align-items-center gap-2">
              <i class="bi bi-house"></i>
              <span class="d-none d-md-inline">Trang chủ</span>
            </RouterLink>
          </li>

          <li class="nav-item dropdown">
            <a class="nav-link dropdown-toggle d-flex align-items-center gap-2" href="#" id="adminUserMenu" role="button" data-bs-toggle="dropdown">
              <img src="https://i.pinimg.com/736x/5b/11/1a/5b111acb80f942a5092c9f66e860ffdf.jpg" class="rounded-circle" width="36" height="36" alt="Admin avatar" />
              <div class="d-none d-lg-block">
                <div class="admin-name">{{ currentUser?.name || 'PHNAM' }}</div>
                <div class="admin-role">Quản trị viên</div>
              </div>
            </a>
            <ul class="dropdown-menu dropdown-menu-end" aria-labelledby="adminUserMenu">
              <li><RouterLink class="dropdown-item" to="/profile"><i class="bi bi-person me-2"></i>Thông tin cá nhân</RouterLink></li>
              <li><a class="dropdown-item" href="#"><i class="bi bi-gear me-2"></i>Cài đặt</a></li>
              <li><a class="dropdown-item" href="#"><i class="bi bi-question-circle me-2"></i>Trợ giúp</a></li>
              <li><hr class="dropdown-divider" /></li>
              <li><RouterLink class="dropdown-item text-danger" to="/login"><i class="bi bi-box-arrow-right me-2"></i>Đăng xuất</RouterLink></li>
            </ul>
          </li>
        </ul>
      </div>
    </div>
  </header>
</template>

<style scoped>
.admin-header {
  background: linear-gradient(135deg, #0f8a56 0%, #2fbf70 100%);
  box-shadow: 0 4px 12px rgba(15, 123, 78, 0.15);
  min-height: 70px;
  padding: 1rem !important;
}

.brand-section {
  gap: 1rem;
}

.brand-icon {
  width: 48px;
  height: 48px;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  color: white;
  backdrop-filter: blur(10px);
}

.brand-title {
  font-size: 1.15rem;
  font-weight: 700;
  color: white;
  line-height: 1.2;
}

.brand-subtitle {
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.8);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.admin-name {
  font-weight: 700;
  color: white;
  font-size: 0.95rem;
  line-height: 1.2;
}

.admin-role {
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.2;
}

.admin-header .nav-link {
  color: rgba(255, 255, 255, 0.9) !important;
  transition: all 0.3s ease;
  padding: 0.5rem 1rem !important;
}

.admin-header .nav-link:hover {
  color: white !important;
}

.admin-header .btn-outline-light {
  border-color: rgba(255, 255, 255, 0.5);
  color: white;
  font-weight: 600;
  transition: all 0.3s ease;
}

.admin-header .btn-outline-light:hover {
  border-color: white;
  background-color: rgba(255, 255, 255, 0.1);
  transform: translateY(-2px);
}

.admin-header .dropdown-menu {
  min-width: 220px;
  border-radius: 1rem;
  border: none;
  box-shadow: 0 12px 28px rgba(15, 23, 42, 0.15);
  margin-top: 0.75rem;
}

.admin-header .dropdown-item {
  padding: 0.75rem 1rem;
  transition: all 0.2s ease;
}

.admin-header .dropdown-item:hover {
  background-color: rgba(15, 138, 86, 0.1);
  color: #0f8a56;
}

.admin-header .dropdown-item.text-danger:hover {
  background-color: rgba(220, 53, 69, 0.1);
  color: #dc3545 !important;
}

@media (max-width: 767.98px) {
  .admin-header {
    padding: 0.75rem !important;
  }

  .brand-title {
    font-size: 1rem;
  }

  .brand-icon {
    width: 40px;
    height: 40px;
    font-size: 1.25rem;
  }
}
</style>