<script setup>
import Header from '../../components/client/Header.vue';
import Footer from '../../components/client/Footer.vue';

</script>
<template>
    <Header></Header>
        <div class="container">
            <RouterView></RouterView>
        </div>

    <Footer></Footer>
</template>