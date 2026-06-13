export const categories = [
  {
    id: 1,
    slug: 'coffee',
    name: 'Coffee',
    icon: '☕',
    description: 'Cà phê rang xay với hương vị đậm đà và tinh tế.',
  },
  {
    id: 2,
    slug: 'milk-tea',
    name: 'Milk Tea',
    icon: '🧋',
    description: 'Trà sữa thơm mát, phù hợp cho mọi thời điểm trong ngày.',
  },
  {
    id: 3,
    slug: 'hot-chocolate',
    name: 'Hot Chocolate',
    icon: '🍫',
    description: 'Sô-cô-la nóng ngọt ngào, mang lại cảm giác ấm áp.',
  },
]

export const products = [
  {
    id: 1,
    name: 'Morning Kick',
    category: 'Coffee',
    categorySlug: 'coffee',
    price: 250000,
    stock: 12,
    rating: 5,
    description: 'Cà phê đậm đà với hương khói, phù hợp cho buổi sáng năng động.',
    features: ['Caffeine cao', 'Hương khói nhẹ', 'Rang vừa', 'Đóng gói an toàn'],
    image: 'https://i.pinimg.com/1200x/b2/2b/4c/b22b4c4341dc0514ba5126c917839ba7.jpg',
    badge: 'Bán chạy',
  },
  {
    id: 2,
    name: 'Velvet Espresso',
    category: 'Coffee',
    categorySlug: 'coffee',
    price: 300000,
    stock: 10,
    rating: 5,
    description: 'Espresso mượt mà, giàu cacao và hương caramel tinh tế.',
    features: ['Crema dày', 'Hương chocolate', 'Mượt mà', 'Hỗ trợ xa xỉ'],
    image: 'https://i.pinimg.com/736x/ab/c8/06/abc80650578ef473de92a69aae13c342.jpg',
    badge: 'Mới',
  },
  {
    id: 3,
    name: 'House Blend',
    category: 'Coffee',
    categorySlug: 'coffee',
    price: 220000,
    stock: 15,
    rating: 4,
    description: 'Blend cân bằng, thích hợp dùng hàng ngày với vị cân bằng.',
    features: ['Vị cân bằng', 'Hương nồng nhẹ', 'Thích hợp mọi thời điểm', 'Giá tốt'],
    image: 'https://i.pinimg.com/736x/9f/f8/d4/9ff8d46793a445dbf8781756aed736f4.jpg',
    badge: 'Khuyến nghị',
  },
  {
    id: 4,
    name: 'Mountain Peak',
    category: 'Coffee',
    categorySlug: 'coffee',
    price: 280000,
    stock: 9,
    rating: 5,
    description: 'Sản phẩm single-origin với hậu vị tươi mát và hương trái cây.',
    features: ['Single origin', 'Hậu vị tươi', 'Tinh tế', 'Mùi trái cây'],
    image: 'https://i.pinimg.com/736x/8a/3e/ef/8a3eeffd8e8311e24c4f2bae68d57434.jpg',
    badge: 'Hiếm',
  },
  {
    id: 5,
    name: 'Caramel Craze',
    category: 'Milk Tea',
    categorySlug: 'milk-tea',
    price: 320000,
    stock: 18,
    rating: 5,
    description: 'Trà sữa vị caramel ngọt mềm, tạo cảm giác dễ chịu mỗi ngày.',
    features: ['Hương caramel', 'Ngọt cân bằng', 'Thạch mềm', 'Mát lạnh'],
    image: 'https://i.pinimg.com/736x/1f/92/5e/1f925e6b3751d194cc96e00af710f0bc.jpg',
    badge: 'Hot sale',
  },
  {
    id: 6,
    name: 'Dark Knight Roast',
    category: 'Hot Chocolate',
    categorySlug: 'hot-chocolate',
    price: 260000,
    stock: 14,
    rating: 5,
    description: 'Sô-cô-la nóng đậm vị, kết hợp với hương cacao thơm sâu.',
    features: ['Béo ngậy', 'Hương cacao', 'Ấm áp', 'Thích hợp buổi tối'],
    image: 'https://i.pinimg.com/736x/aa/1c/ae/aa1cae1e68307c06a878048674db302c.jpg',
    badge: 'Giảm giá',
  },
]

export const featuredProducts = products.slice(0, 4)

export function getProductById(id) {
  return products.find((product) => product.id === Number(id)) || null
}

export function getProductsByCategory(categorySlug) {
  if (!categorySlug) {
    return products
  }

  return products.filter((product) => product.categorySlug === categorySlug)
}

export function formatCurrency(value) {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(value)
}
