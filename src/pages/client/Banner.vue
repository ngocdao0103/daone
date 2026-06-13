<template>

    <div
        id="carouselExampleCaptions"
        class="carousel slide"
        data-bs-ride="carousel"
    >

        <!-- Indicators -->
        <div class="carousel-indicators">

            <button
                type="button"
                data-bs-target="#carouselExampleCaptions"
                data-bs-slide-to="0"
                class="active"
            ></button>

            <button
                type="button"
                data-bs-target="#carouselExampleCaptions"
                data-bs-slide-to="1"
            ></button>

            <button
                type="button"
                data-bs-target="#carouselExampleCaptions"
                data-bs-slide-to="2"
            ></button>

        </div>

        <!-- Slides -->
        <div class="carousel-inner rounded">

            <!-- Item 1 -->
            <div class="carousel-item active">

                <img
                    src="https://i1-c.pinimg.com/1200x/cd/8f/5f/cd8f5fb9dd70e20ce978808ca2441a60.jpg"
                    class="d-block w-100 banner-image"
                    alt=""
                >

                <div class="carousel-caption d-none d-md-block">

                    <h2 class="fw-bold">
                        Cà phê cao cấp
                    </h2>

                    <p>
                        Thưởng thức hương thơm đậm đà và hương vị nguyên chất.
                    </p>

                </div>

            </div>

            <!-- Item 2 -->
            <div class="carousel-item">

                <img
                    src="https://i1-c.pinimg.com/1200x/35/70/a1/3570a1ce68fcac4317538ebd9526d736.jpg"
                    class="d-block w-100 banner-image"
                    alt=""
                >

                <div class="carousel-caption d-none d-md-block">

                    <h2 class="fw-bold">
                        Trà sửa tươi mát
                    </h2>

                    <p>
                        Vị ngọt ngào với nguyên liệu cao cấp.
                    </p>

                </div>

            </div>

            <!-- Item 3 -->
            <div class="carousel-item">

                <img
                    src="https://i1-c.pinimg.com/736x/aa/1c/ae/aa1cae1e68307c06a878048674db302c.jpg"
                    class="d-block w-100 banner-image"
                    alt=""
                >

                <div class="carousel-caption d-none d-md-block">

                    <h2 class="fw-bold">
                        Sô-cô-la nóng
                    </h2>

                    <p>
                        Ấm áp và ngon miệng cho mọi khoảnh khắc.
                    </p>

                </div>

            </div>

        </div>

        <!-- Prev -->
        <button
            class="carousel-control-prev"
            type="button"
            data-bs-target="#carouselExampleCaptions"
            data-bs-slide="prev"
        >

            <span class="carousel-control-prev-icon"></span>

        </button>

        <!-- Next -->
        <button
            class="carousel-control-next"
            type="button"
            data-bs-target="#carouselExampleCaptions"
            data-bs-slide="next"
        >

            <span class="carousel-control-next-icon"></span>

        </button>

    </div>

</template>

<style scoped>

.banner-image{
    height: 500px;
    object-fit: cover;
}

/* Mobile */
@media (max-width: 768px){

    .banner-image{
        height: 250px;
    }

}

.carousel-caption{
    background: rgba(0,0,0,0.4);
    border-radius: 10px;
    padding: 20px;
}

</style>