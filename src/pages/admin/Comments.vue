<script setup>
import { computed, ref } from 'vue'

const comments = ref([
  { id: 1, author: 'Nguyễn Văn A', postTitle: 'Khuyến mãi mùa hè', content: 'Sản phẩm rất đẹp, giao hàng nhanh.', status: 'Hiển thị', createdAt: '2026-05-04' },
  { id: 2, author: 'Trần Thị B', postTitle: 'Cách chọn hương vị mới', content: 'Cảm ơn bạn, rất hữu ích.', status: 'Chờ duyệt', createdAt: '2026-05-10' },
  { id: 3, author: 'Lê Văn C', postTitle: 'Sản phẩm mới tháng này', content: 'Mình muốn hỏi thêm về tồn kho.', status: 'Ẩn', createdAt: '2026-05-12' },
])

const search = ref('')
const statusFilter = ref('Tất cả')
const editingId = ref(null)
const message = ref('')

const form = ref({
  author: '',
  postTitle: '',
  content: '',
  status: 'Hiển thị',
})

const filteredComments = computed(() => {
  return comments.value.filter((comment) => {
    const keyword = search.value.toLowerCase()
    const matchSearch = !keyword
      || comment.author.toLowerCase().includes(keyword)
      || comment.postTitle.toLowerCase().includes(keyword)
      || comment.content.toLowerCase().includes(keyword)

    const matchStatus = statusFilter.value === 'Tất cả' || comment.status === statusFilter.value

    return matchSearch && matchStatus
  })
})

function resetForm() {
  form.value = {
    author: '',
    postTitle: '',
    content: '',
    status: 'Hiển thị',
  }
  editingId.value = null
}

function saveComment() {
  if (!form.value.author || !form.value.postTitle || !form.value.content) {
    message.value = 'Vui lòng nhập đầy đủ thông tin bình luận.'
    return
  }

  if (editingId.value) {
    comments.value = comments.value.map((comment) =>
      comment.id === editingId.value ? { ...comment, ...form.value } : comment
    )
    message.value = 'Bình luận đã được cập nhật.'
  } else {
    comments.value = [{
      id: Date.now(),
      ...form.value,
      createdAt: new Date().toISOString().slice(0, 10),
    }, ...comments.value]
    message.value = 'Bình luận mới đã được thêm.'
  }

  resetForm()
}

function editComment(comment) {
  editingId.value = comment.id
  form.value = { ...comment }
}

function deleteComment(commentId) {
  comments.value = comments.value.filter((comment) => comment.id !== commentId)
  if (editingId.value === commentId) {
    resetForm()
  }
  message.value = 'Bình luận đã được xóa.'
}
</script>

<template>
  <section class="admin-page py-4">
    <div class="container-fluid">
      <div class="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
        <div>
          <h1 class="h3 mb-1">Quản lý bình luận</h1>
          <p class="text-muted mb-0">Duyệt, chỉnh sửa và quản lý bình luận khách hàng.</p>
        </div>
      </div>

      <div class="row g-4">
        <div class="col-lg-4">
          <div class="card shadow-sm rounded-4 p-4">
            <h2 class="h5 fw-bold mb-3">{{ editingId ? 'Chỉnh sửa bình luận' : 'Thêm bình luận' }}</h2>
            <form @submit.prevent="saveComment" class="row g-3">
              <div class="col-12">
                <label class="form-label">Tên người bình luận</label>
                <input v-model="form.author" class="form-control" required />
              </div>
              <div class="col-12">
                <label class="form-label">Bài viết</label>
                <input v-model="form.postTitle" class="form-control" required />
              </div>
              <div class="col-12">
                <label class="form-label">Trạng thái</label>
                <select v-model="form.status" class="form-select">
                  <option>Hiển thị</option>
                  <option>Chờ duyệt</option>
                  <option>Ẩn</option>
                </select>
              </div>
              <div class="col-12">
                <label class="form-label">Nội dung</label>
                <textarea v-model="form.content" rows="5" class="form-control" required></textarea>
              </div>
              <div class="col-12">
                <button type="submit" class="btn btn-success me-2">{{ editingId ? 'Cập nhật' : 'Thêm bình luận' }}</button>
                <button v-if="editingId" type="button" class="btn btn-outline-secondary" @click="resetForm">Hủy</button>
              </div>
            </form>
            <div v-if="message" class="alert alert-success mt-3 mb-0">{{ message }}</div>
          </div>
        </div>

        <div class="col-lg-8">
          <div class="card shadow-sm rounded-4 p-4">
            <div class="row g-3 mb-3">
              <div class="col-md-6">
                <input v-model="search" class="form-control" placeholder="Tìm theo tên, bài viết hoặc nội dung" />
              </div>
              <div class="col-md-6">
                <select v-model="statusFilter" class="form-select">
                  <option>Tất cả</option>
                  <option>Hiển thị</option>
                  <option>Chờ duyệt</option>
                  <option>Ẩn</option>
                </select>
              </div>
            </div>

            <div class="table-responsive">
              <table class="table table-hover align-middle mb-0">
                <thead class="table-light">
                  <tr>
                    <th>Tác giả</th>
                    <th>Bài viết</th>
                    <th>Nội dung</th>
                    <th>Trạng thái</th>
                    <th>Ngày tạo</th>
                    <th class="text-end">Hành động</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="comment in filteredComments" :key="comment.id">
                    <td>{{ comment.author }}</td>
                    <td>{{ comment.postTitle }}</td>
                    <td>{{ comment.content }}</td>
                    <td>{{ comment.status }}</td>
                    <td>{{ comment.createdAt }}</td>
                    <td class="text-end action-cell">
                      <button class="btn btn-sm btn-primary" @click="editComment(comment)">Sửa</button>
                      <button class="btn btn-sm btn-outline-danger" @click="deleteComment(comment.id)">Xóa</button>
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
