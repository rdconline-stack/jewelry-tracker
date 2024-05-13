<script setup lang="ts">
const props = defineProps(['width', 'height', 'src']);
const srcs = computed(() => {
  if(props.src && props.src.length) {
    return props.src.filter((s: string) => s);
  }
  return [];
})
</script>

<template>
  <v-dialog width="auto">
    <template v-slot:activator="{props}">
      <v-card
          :width="width ?? 80"
          :height="height ?? 80"
          v-bind="props"
      >
        <UtilImage
            aspect-ratio="1"
            cover=""
            :width="width ?? 80"
            :height="height ?? 80"
            :src="srcs[0]"
        ></UtilImage>
      </v-card>
    </template>
    <template v-slot:default="{isActive}">
      <v-card width="900">
        <v-carousel>
          <template v-for="s in srcs">
            <v-carousel-item
                :src="useImageUrl(s, 0, 0)"
            ></v-carousel-item>
          </template>
        </v-carousel>
      </v-card>
    </template>
  </v-dialog>
</template>

<style scoped>

</style>