<script setup>
import Header from '../../components/admin/Header.vue'
import Sidebar from '../../components/admin/Sidebar.vue'
</script>

<template>
  <div class="admin-layout min-vh-100 bg-light">
    <Header />

    <div class="container-fluid px-3 py-4">
      <div class="row g-3">
        <aside class="col-12 col-xl-2">
          <Sidebar />
        </aside>

        <main class="col-12 col-xl-10">
          <router-view />
        </main>
      </div>
    </div>
  </div>
</template>

<style scoped>
.admin-layout {
  background: #f8f9fb;
}
</style>