<script setup>
import Banner from './Banner.vue'
</script>

<template>
  <div class="container">
    <Banner />

    <div class="mt-5">
      <h2 class="mb-4 text-center">VỀ CHÚNG TÔI</h2>
      <p class="text-center text-muted mb-5">
        Tìm hiểu câu chuyện đằng sau Milkteacoffee - nơi chất lượng gặp gỡ niềm đam mê.
      </p>
    </div>

    <div class="mb-5">
      <div class="row align-items-center">
        <div class="col-lg-6 col-md-12">
          <img
            src="https://i.pinimg.com/736x/3e/a9/9a/3ea99a7e001b76b02ee2dee19a2f1cba.jpg"
            alt="Câu chuyện của chúng tôi"
            class="img-fluid rounded mb-4 mb-lg-0"
          />
        </div>
        <div class="col-lg-6 col-md-12">
          <h3 class="mb-3">Câu chuyện của chúng tôi</h3>
          <p class="text-muted mb-3">
            Ra mắt từ năm 2020, Milkteacoffee bắt đầu với sứ mệnh mang đến những ly trà sữa, cà phê và sô-cô-la chất lượng cao nhất cho cộng đồng. Từ một quán nhỏ, chúng tôi đã trở thành điểm đến được yêu thích của những người đam mê đồ uống.
          </p>
          <p class="text-muted mb-3">
            Chúng tôi cam kết chỉ sử dụng nguyên liệu cao cấp, được tuyển chọn từ những nhà cung cấp đáng tin cậy trên toàn thế giới. Mỗi ly đồ uống đều được pha chế tỉ mỉ bởi đội ngũ barista để đảm bảo hương vị ổn định và chất lượng tuyệt hảo.
          </p>
          <p class="text-muted">
            Hôm nay, chúng tôi tự hào phục vụ hàng nghìn khách hàng hài lòng, những người cùng chia sẻ niềm đam mê với hương vị tuyệt vời và dịch vụ tận tâm.
          </p>
        </div>
      </div>
    </div>

    <div class="row mb-5">
      <div class="col-md-4 mb-3">
        <div class="card shadow-sm h-100 p-4 text-center">
          <div class="mb-3">
            <i class="bi bi-award fs-1 text-success"></i>
          </div>
          <h5 class="mb-3">Chất lượng</h5>
          <p class="text-muted small">
            Chúng tôi cam kết sử dụng nguyên liệu cao cấp và duy trì tiêu chuẩn cao nhất cho từng ly đồ uống.
          </p>
        </div>
      </div>

      <div class="col-md-4 mb-3">
        <div class="card shadow-sm h-100 p-4 text-center">
          <div class="mb-3">
            <i class="bi bi-heart fs-1 text-success"></i>
          </div>
          <h5 class="mb-3">Đam mê</h5>
          <p class="text-muted small">
            Đội ngũ của chúng tôi luôn nỗ lực tạo nên những trải nghiệm đáng nhớ và xây dựng mối quan hệ lâu dài với khách hàng.
          </p>
        </div>
      </div>

      <div class="col-md-4 mb-3">
        <div class="card shadow-sm h-100 p-4 text-center">
          <div class="mb-3">
            <i class="bi bi-people fs-1 text-success"></i>
          </div>
          <h5 class="mb-3">Cộng đồng</h5>
          <p class="text-muted small">
            Chúng tôi tin rằng việc hỗ trợ cộng đồng địa phương và lan tỏa giá trị tích cực là điều quan trọng.
          </p>
        </div>
      </div>
    </div>

    <div class="mb-5">
      <h3 class="mb-4 text-center">Đội ngũ của chúng tôi</h3>
      <div class="row">
        <div class="col-lg-3 col-md-6 mb-3">
          <div class="card shadow-sm text-center">
            <img
              src="https://i.pinimg.com/736x/22/08/e2/2208e2f94927a972a7dc45bc7dab2bcd.jpg"
              class="card-img-top"
              alt="Thành viên đội ngũ"
            />
            <div class="card-body">
              <h5 class="card-title">Sarah Johnson</h5>
              <p class="text-muted small">Sáng lập & CEO</p>
            </div>
          </div>
        </div>

        <div class="col-lg-3 col-md-6 mb-3">
          <div class="card shadow-sm text-center">
            <img
              src="https://i.pinimg.com/736x/22/08/e2/2208e2f94927a972a7dc45bc7dab2bcd.jpg"
              class="card-img-top"
              alt="Thành viên đội ngũ"
            />
            <div class="card-body">
              <h5 class="card-title">Michael Chen</h5>
              <p class="text-muted small">Barista trưởng</p>
            </div>
          </div>
        </div>

        <div class="col-lg-3 col-md-6 mb-3">
          <div class="card shadow-sm text-center">
            <img
              src="https://i.pinimg.com/736x/22/08/e2/2208e2f94927a972a7dc45bc7dab2bcd.jpg"
              class="card-img-top"
              alt="Thành viên đội ngũ"
            />
            <div class="card-body">
              <h5 class="card-title">Emma Wilson</h5>
              <p class="text-muted small">Quản lý vận hành</p>
            </div>
          </div>
        </div>

        <div class="col-lg-3 col-md-6 mb-3">
          <div class="card shadow-sm text-center">
            <img
              src="https://i.pinimg.com/736x/22/08/e2/2208e2f94927a972a7dc45bc7dab2bcd.jpg"
              class="card-img-top"
              alt="Thành viên đội ngũ"
            />
            <div class="card-body">
              <h5 class="card-title">David Kim</h5>
              <p class="text-muted small">Trưởng phòng khách hàng</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="bg-light py-5">
      <div class="mt-5">
        <h3 class="mb-4 text-center">Thành tựu của chúng tôi</h3>

        <div class="row text-center">
          <div class="col-md-3 col-sm-6 mb-3">
            <div class="mb-2">
              <h4 class="text-success">5000+</h4>
              <p class="text-muted">Khách hàng hài lòng</p>
            </div>
          </div>

          <div class="col-md-3 col-sm-6 mb-3">
            <div class="mb-2">
              <h4 class="text-success">50+</h4>
              <p class="text-muted">Món trong thực đơn</p>
            </div>
          </div>

          <div class="col-md-3 col-sm-6 mb-3">
            <div class="mb-2">
              <h4 class="text-success">4.8★</h4>
              <p class="text-muted">Đánh giá khách hàng</p>
            </div>
          </div>

          <div class="col-md-3 col-sm-6 mb-3">
            <div class="mb-2">
              <h4 class="text-success">3</h4>
              <p class="text-muted">Năm kinh doanh</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.card {
  border: none;
  border-radius: 8px;
  transition: 0.3s;
}

.card:hover {
  transform: translateY(-5px);
}

.card img {
  height: 250px;
  object-fit: cover;
}

.bi {
  color: #28a745;
}

.text-success {
  color: #28a745 !important;
}
</style>