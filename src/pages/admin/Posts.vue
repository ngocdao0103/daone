<script setup>
import { computed, ref } from 'vue'

const posts = ref([
  { id: 1, title: 'Khuyến mãi mùa hè', author: 'Nguyễn Văn A', category: 'Tin tức', status: 'Đã xuất bản', views: 123 },
  { id: 2, title: 'Cách chọn hương vị mới', author: 'Trần Thị B', category: 'Hướng dẫn', status: 'Bản nháp', views: 45 },
  { id: 3, title: 'Sản phẩm mới tháng này', author: 'Lê Văn C', category: 'Sản phẩm', status: 'Đã xuất bản', views: 211 },
])

const search = ref('')
const categoryFilter = ref('Tất cả')
const statusFilter = ref('Tất cả')
const editingId = ref(null)
const message = ref('')

const form = ref({
  title: '',
  author: '',
  category: 'Tin tức',
  status: 'Đã xuất bản',
  content: '',
})

const filteredPosts = computed(() => {
  return posts.value.filter((post) => {
    const keyword = search.value.toLowerCase()
    const matchSearch = !keyword
      || post.title.toLowerCase().includes(keyword)
      || post.author.toLowerCase().includes(keyword)
      || post.category.toLowerCase().includes(keyword)

    const matchCategory = categoryFilter.value === 'Tất cả' || post.category === categoryFilter.value
    const matchStatus = statusFilter.value === 'Tất cả' || post.status === statusFilter.value

    return matchSearch && matchCategory && matchStatus
  })
})

function resetForm() {
  form.value = {
    title: '',
    author: '',
    category: 'Tin tức',
    status: 'Đã xuất bản',
    content: '',
  }
  editingId.value = null
}

function savePost() {
  if (!form.value.title || !form.value.author) {
    message.value = 'Vui lòng nhập tiêu đề và tác giả.'
    return
  }

  if (editingId.value) {
    posts.value = posts.value.map((post) =>
      post.id === editingId.value ? { ...post, ...form.value, views: post.views } : post
    )
    message.value = 'Bài viết đã được cập nhật.'
  } else {
    posts.value = [{
      id: Date.now(),
      ...form.value,
      views: 0,
    }, ...posts.value]
    message.value = 'Bài viết mới đã được thêm.'
  }

  resetForm()
}

function editPost(post) {
  editingId.value = post.id
  form.value = { ...post }
}

function deletePost(postId) {
  posts.value = posts.value.filter((post) => post.id !== postId)
  if (editingId.value === postId) {
    resetForm()
  }
  message.value = 'Bài viết đã được xóa.'
}
</script>

<template>
  <section class="admin-page py-4">
    <div class="container-fluid">
      <div class="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
        <div>
          <h1 class="h3 mb-1">Quản lý bài viết</h1>
          <p class="text-muted mb-0">Quản trị nội dung bài viết, trạng thái và bộ lọc tìm kiếm.</p>
        </div>
      </div>

      <div class="row g-4">
        <div class="col-lg-4">
          <div class="card shadow-sm rounded-4 p-4">
            <h2 class="h5 fw-bold mb-3">{{ editingId ? 'Chỉnh sửa bài viết' : 'Thêm bài viết' }}</h2>
            <form @submit.prevent="savePost" class="row g-3">
              <div class="col-12">
                <label class="form-label">Tiêu đề</label>
                <input v-model="form.title" class="form-control" required />
              </div>
              <div class="col-12">
                <label class="form-label">Tác giả</label>
                <input v-model="form.author" class="form-control" required />
              </div>
              <div class="col-12">
                <label class="form-label">Danh mục</label>
                <select v-model="form.category" class="form-select">
                  <option>Tin tức</option>
                  <option>Hướng dẫn</option>
                  <option>Sản phẩm</option>
                </select>
              </div>
              <div class="col-12">
                <label class="form-label">Trạng thái</label>
                <select v-model="form.status" class="form-select">
                  <option>Đã xuất bản</option>
                  <option>Bản nháp</option>
                </select>
              </div>
              <div class="col-12">
                <label class="form-label">Nội dung</label>
                <textarea v-model="form.content" rows="5" class="form-control"></textarea>
              </div>
              <div class="col-12">
                <button type="submit" class="btn btn-success me-2">{{ editingId ? 'Cập nhật' : 'Thêm bài viết' }}</button>
                <button v-if="editingId" type="button" class="btn btn-outline-secondary" @click="resetForm">Hủy</button>
              </div>
            </form>
            <div v-if="message" class="alert alert-success mt-3 mb-0">{{ message }}</div>
          </div>
        </div>

        <div class="col-lg-8">
          <div class="card shadow-sm rounded-4 p-4">
            <div class="row g-3 mb-3">
              <div class="col-md-5">
                <input v-model="search" class="form-control" placeholder="Tìm theo tiêu đề, tác giả hoặc danh mục" />
              </div>
              <div class="col-md-3">
                <select v-model="categoryFilter" class="form-select">
                  <option>Tất cả</option>
                  <option>Tin tức</option>
                  <option>Hướng dẫn</option>
                  <option>Sản phẩm</option>
                </select>
              </div>
              <div class="col-md-4">
                <select v-model="statusFilter" class="form-select">
                  <option>Tất cả</option>
                  <option>Đã xuất bản</option>
                  <option>Bản nháp</option>
                </select>
              </div>
            </div>

            <div class="table-responsive">
              <table class="table table-hover align-middle mb-0">
                <thead class="table-light">
                  <tr>
                    <th>Tiêu đề</th>
                    <th>Tác giả</th>
                    <th>Danh mục</th>
                    <th>Trạng thái</th>
                    <th>Lượt xem</th>
                    <th class="text-end">Hành động</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="post in filteredPosts" :key="post.id">
                    <td>{{ post.title }}</td>
                    <td>{{ post.author }}</td>
                    <td>{{ post.category }}</td>
                    <td>{{ post.status }}</td>
                    <td>{{ post.views }}</td>
                    <td class="text-end action-cell">
                      <button class="btn btn-sm btn-primary" @click="editPost(post)">Sửa</button>
                      <button class="btn btn-sm btn-outline-danger" @click="deletePost(post.id)">Xóa</button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.admin-page {
  min-height: calc(100vh - 112px);
}
</style>
