<template>
  <div class="admin-sidebar bg-white rounded-4 shadow-sm p-3 h-100">
    <div class="mb-4 text-center">
      <div class="avatar rounded-circle bg-success text-white d-inline-flex align-items-center justify-content-center mb-2" style="width: 56px; height: 56px;">
        <i class="bi bi-person-fill fs-4"></i>
      </div>
      <div>
        <strong>PHNAM</strong>
        <div class="text-muted small">Administrator</div>
      </div>
    </div>

    <nav class="nav flex-column gap-2">
      <RouterLink to="/admin" class="nav-link rounded-3 px-3 py-2 text-dark" active-class="active">
        <i class="bi bi-speedometer2 me-2"></i> Dashboard
      </RouterLink>
      <RouterLink to="/admin/categories" class="nav-link rounded-3 px-3 py-2 text-dark" active-class="active">
        <i class="bi bi-tags me-2"></i> Danh mục
      </RouterLink>
      <RouterLink to="/admin/product" class="nav-link rounded-3 px-3 py-2 text-dark" active-class="active">
        <i class="bi bi-box-seam me-2"></i> Sản phẩm
      </RouterLink>
      <RouterLink to="/admin/users" class="nav-link rounded-3 px-3 py-2 text-dark" active-class="active">
        <i class="bi bi-people me-2"></i> Người dùng
      </RouterLink>
      <RouterLink to="/admin/posts" class="nav-link rounded-3 px-3 py-2 text-dark" active-class="active">
        <i class="bi bi-file-earmark-text me-2"></i> Bài viết
      </RouterLink>
      <RouterLink to="/admin/comments" class="nav-link rounded-3 px-3 py-2 text-dark" active-class="active">
        <i class="bi bi-chat-dots me-2"></i> Bình luận
      </RouterLink>
      <RouterLink to="/admin/orders" class="nav-link rounded-3 px-3 py-2 text-dark" active-class="active">
        <i class="bi bi-bag-check me-2"></i> Đơn hàng
      </RouterLink>
    </nav>
  </div>
</template>

<script setup>
</script>

<style scoped>
.admin-sidebar {
  min-height: calc(100vh - 112px);
}

.admin-sidebar .nav-link {
  color: #495057;
  border: 1px solid transparent;
}

.admin-sidebar .nav-link:hover,
.admin-sidebar .nav-link.active {
  color: #0d6efd;
  background: rgba(13, 110, 253, 0.08);
  border-color: rgba(13, 110, 253, 0.12);
}
</style>