<script setup lang="ts">
interface Props {
  text: string;
  type?: string;
  icon?: string
}
const props = defineProps<Props>();
const emit = defineEmits(['confirm', 'disprove'])
const loading = ref(false);
const onConfirm = () => {
  loading.value = true

  setInterval(()=> {
    loading.value = false;
    emit('confirm');
  }, 500)
}
</script>

<template>
<v-card max-width="500" min-width="300">
  <v-alert
      density="default"
      :type="type || 'error'"
      variant="text"
      :text="text"
      :icon="icon || 'mdi-trash-can'"
  ></v-alert>
  <v-card-actions>
    <v-btn
        text="cancel"
        variant="text"
        @click="emit('disprove')"
    >
    </v-btn>
    <v-spacer></v-spacer>
    <v-btn
      text="confirm"
      variant="flat"
      :color="type || 'error'"
      :append-icon="icon || 'mdi-delete'"
      :loading="loading"
      @click="onConfirm"
    ></v-btn>
  </v-card-actions>
</v-card>
</template>

<style scoped>

</style>