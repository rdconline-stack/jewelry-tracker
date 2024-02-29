<script setup lang="ts">
interface Props {
  width?: number;
  height?: number;
  avatarUrl?: string;
  group: string;
  name: string;
  phone?: string;
}

const props = defineProps<Props>();
</script>

<template>
  <v-card
      :width="width || 180"
      :height="height"
      elevation="0"
      border
      class="d-flex align-center py-1"
  >
    <v-avatar
        size="40"
        :image="avatarUrl || './no-avatar.jpg'"
        class="mx-1"
    ></v-avatar>
    <div class="flex-fill d-flex flex-column align-end mr-2">
      <div class="font-weight-bold">
        {{ group }}
      </div>
      <div>
        {{ name }}
      </div>
      <div v-if="phone">{{phone}}</div>
    </div>
  </v-card>
</template>

<style scoped>

</style>