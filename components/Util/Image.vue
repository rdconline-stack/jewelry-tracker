<template>
  <v-img
      :cover="cover"
      :aspect-ratio="aspectRatio"
      :src="getSrc || '/no-image.png'"
      @click="onClick"
  >
    <template v-slot:placeholder>
      <div class="d-flex align-center justify-center fill-height">
        <v-progress-circular
            color="grey-lighten-4"
            indeterminate
        ></v-progress-circular>
      </div>
    </template>
  </v-img>
</template>

<script setup>

const props = defineProps(['width', 'height', 'src', 'aspectRatio', 'cover', 'border']);
const emit = defineEmits(['click']);
const getSrc = computed(() => {
  return props.src;
});
const onClick = () => {
  emit('click', props.src);
}
</script>

<style scoped>

</style>
