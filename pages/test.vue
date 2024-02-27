<script setup lang="ts">

const products = ref();
const loading = ref(false);
const getFetchAllProduct = async () => {
  loading.value = true
  const {data: productFetch} = await useFetch('https://fakestoreapi.com/products')
  products.value = productFetch.value;
  loading.value = false
}

interface Person {
  setName(): void;
}

const persons: Person[] = [
  {
    setName() {
      console.log('Hi im from person!')
    }
  }
]
</script>

<template>
  <div class="pa-3 ma-2">
    <v-btn
        :loading="loading"
        @click="getFetchAllProduct">
      fetch

    </v-btn>
    <v-btn
        @click="persons[0].setName()"
    ></v-btn>
    <div class="d-flex flex-row" v-for="product in products">
      <v-card class="ma-2">
        {{ product.id }}
        {{ product.title }}
        <v-card-text>
          <v-img width="120" :src="product.image"></v-img>
        </v-card-text>
      </v-card>
    </div>
  </div>
</template>

<style scoped>

</style>