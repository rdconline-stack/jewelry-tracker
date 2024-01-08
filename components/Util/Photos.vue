<script setup lang="ts">
const props = defineProps(['width', 'height', 'src']);
</script>

<template>
  <v-dialog width="auto">
    <template v-slot:activator="{props}">
      <v-card
          :width="width ?? 80"
          :height="height ?? 80"
          v-bind="props"
      >
        <v-img
            aspect-ratio="1"
            cover=""
            :src="src[0] "
        ></v-img>
      </v-card>
    </template>
    <template v-slot:default="{isActive}">
      <v-card width="800">
        <v-carousel>
          <template v-for="s in src">

            <v-carousel-item
                :src="s"
                cover
            ></v-carousel-item>
          </template>


        </v-carousel>
      </v-card>
    </template>
  </v-dialog>
</template>

<style scoped>

</style>