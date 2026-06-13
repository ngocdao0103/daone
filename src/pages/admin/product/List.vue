<script setup>
import { computed, ref } from 'vue'
import { categories, formatCurrency, products as seedProducts } from '../../../data/catalog'

const products = ref([...seedProducts])
const message = ref('')
const editingId = ref(null)
const search = ref('')
const categoryFilter = ref('Tất cả')

const form = ref({
  name: '',
  categorySlug: 'coffee',
  price: 0,
  stock: 0,
  description: '',
  image: 'https://i.pinimg.com/736x/aa/1c/ae/aa1cae1e68307c06a878048674db302c.jpg',
})

const categoryOptions = computed(() => [{ name: 'Tất cả', slug: 'Tất cả' }, ...categories])

const filteredProducts = computed(() => {
  return products.value.filter((product) => {
    const keyword = search.value.toLowerCase()
    const matchesSearch = !keyword
      || product.name.toLowerCase().includes(keyword)
      || product.category.toLowerCase().includes(keyword)
      || product.description.toLowerCase().includes(keyword)

    const matchesCategory = categoryFilter.value === 'Tất cả' || product.categorySlug === categoryFilter.value

    return matchesSearch && matchesCategory
  })
})

function resetForm() {
  form.value = {
    name: '',
    categorySlug: 'coffee',
    price: 0,
    stock: 0,
    description: '',
    image: 'https://i.pinimg.com/736x/aa/1c/ae/aa1cae1e68307c06a878048674db302c.jpg',
  }
  editingId.value = null
}

function saveProduct() {
  const selectedCategory = categories.find((item) => item.slug === form.value.categorySlug)

  if (!selectedCategory) {
    message.value = 'Vui lòng chọn danh mục hợp lệ.'
    return
  }

  const payload = {
    id: editingId.value ?? Date.now(),
    name: form.value.name,
    category: selectedCategory.name,
    categorySlug: selectedCategory.slug,
    price: Number(form.value.price),
    stock: Number(form.value.stock),
    rating: 5,
    description: form.value.description,
    features: ['Sản phẩm quản trị'],
    image: form.value.image,
    badge: editingId.value ? 'Đang chỉnh sửa' : 'Mới',
  }

  if (editingId.value) {
    products.value = products.value.map((item) => (item.id === editingId.value ? payload : item))
    message.value = 'Sản phẩm đã được cập nhật.'
  } else {
    products.value = [payload, ...products.value]
    message.value = 'Sản phẩm mới đã được thêm.'
  }

  resetForm()
}

function editProduct(product) {
  editingId.value = product.id
  form.value = {
    name: product.name,
    categorySlug: product.categorySlug,
    price: product.price,
    stock: product.stock,
    description: product.description,
    image: product.image,
  }
}

function deleteProduct(productId) {
  products.value = products.value.filter((item) => item.id !== productId)
  message.value = 'Sản phẩm đã được xóa.'
  if (editingId.value === productId) {
    resetForm()
  }
}
</script>

<template>
  <section class="admin-page py-4">
    <div class="container-fluid">
      <div class="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
        <div>
          <h1 class="h3 mb-1">Quản lý sản phẩm</h1>
          <p class="text-muted mb-0">Theo dõi danh mục và sản phẩm bán hàng từ giao diện admin.</p>
        </div>
      </div>

      <div class="row g-4">
        <div class="col-lg-4">
          <div class="card shadow-sm rounded-4 p-4">
            <h2 class="h5 fw-bold mb-3">{{ editingId ? 'Chỉnh sửa sản phẩm' : 'Thêm sản phẩm' }}</h2>
            <form @submit.prevent="saveProduct" class="row g-3">
              <div class="col-12">
                <label class="form-label">Tên sản phẩm</label>
                <input v-model="form.name" type="text" class="form-control" required />
              </div>
              <div class="col-12">
                <label class="form-label">Danh mục</label>
                <select v-model="form.categorySlug" class="form-select">
                  <option v-for="category in categoryOptions.filter((item) => item.slug !== 'Tất cả')" :key="category.slug" :value="category.slug">
                    {{ category.name }}
                  </option>
                </select>
              </div>
              <div class="col-md-6">
                <label class="form-label">Giá</label>
                <input v-model.number="form.price" type="number" min="0" class="form-control" required />
              </div>
              <div class="col-md-6">
                <label class="form-label">Tồn kho</label>
                <input v-model.number="form.stock" type="number" min="0" class="form-control" required />
              </div>
              <div class="col-12">
                <label class="form-label">Mô tả</label>
                <textarea v-model="form.description" rows="4" class="form-control"></textarea>
              </div>
              <div class="col-12">
                <label class="form-label">URL hình ảnh</label>
                <input v-model="form.image" type="url" class="form-control" />
              </div>
              <div class="col-12">
                <button type="submit" class="btn btn-success me-2">{{ editingId ? 'Cập nhật' : 'Thêm sản phẩm' }}</button>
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
                <input v-model="search" class="form-control" placeholder="Tìm theo tên, danh mục hoặc mô tả" />
              </div>
              <div class="col-md-6">
                <select v-model="categoryFilter" class="form-select">
                  <option>Tất cả</option>
                  <option v-for="category in categories" :key="category.slug" :value="category.slug">
                    {{ category.name }}
                  </option>
                </select>
              </div>
            </div>

            <div class="table-responsive">
              <table class="table table-hover align-middle mb-0">
                <thead class="table-light">
                  <tr>
                    <th>Ảnh</th>
                    <th>Sản phẩm</th>
                    <th>Danh mục</th>
                    <th>Giá</th>
                    <th>Tồn kho</th>
                    <th class="text-end">Hành động</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="product in filteredProducts" :key="product.id">
                    <td style="width: 90px;">
                      <img :src="product.image" :alt="product.name" class="rounded-3 img-fluid product-thumb" />
                    </td>
                    <td>
                      <div class="fw-semibold">{{ product.name }}</div>
                      <small class="text-muted">{{ product.description }}</small>
                    </td>
                    <td>{{ product.category }}</td>
                    <td>{{ formatCurrency(product.price) }}</td>
                    <td>{{ product.stock }}</td>
                    <td class="text-end action-cell">
                      <button class="btn btn-sm btn-primary" @click="editProduct(product)">Sửa</button>
                      <button class="btn btn-sm btn-outline-danger" @click="deleteProduct(product.id)">Xóa</button>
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

.product-thumb {
  width: 70px;
  height: 70px;
  object-fit: cover;
}
</style>
