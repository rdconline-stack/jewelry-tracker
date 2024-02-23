<script setup lang="ts">
interface Props {
  firstName: string;
  lastName: string;
  avatarUrl?: string;
}
const props = defineProps<Props>();

</script>

<template>
  <v-card
      width="180"
      variant="tonal"
      class="d-flex flex-row justify-space-between align-center pa-2"
  >
    <v-avatar size="40">
      <v-img cover="cover" :src="avatarUrl || ''" v-if="avatarUrl"></v-img>
      <v-icon icon="mdi-account-circle" v-if="!avatarUrl"></v-icon>
    </v-avatar>
    <v-sheet width="120" class="text-end font-weight-bold">
       {{ firstName + ' ' + lastName }}
    </v-sheet>
  </v-card>
</template>

<style scoped>

</style>