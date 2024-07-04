<script setup lang="ts">
interface Props {
  firstName?: string;
  lastName?: string;
  avatarUrl?: string;
  variant?: string;
  width?: number;
}
withDefaults(defineProps<Props>(),{
	width: 180,
	variant: 'tonal'
});

</script>

<template>
  <v-card
      :width="width"
      :variant="variant"
      class="d-flex flex-row justify-space-between align-center pa-2"
  >
    <v-avatar size="40">
      <UtilImage size="40" :src="avatarUrl || ''" v-if="avatarUrl"></UtilImage>
      <v-icon icon="mdi-account-circle" v-else></v-icon>
    </v-avatar>
    <v-sheet  width="140" class="text-end text-caption font-weight-bold">
      <span v-if="firstName">{{firstName}}</span> &nbsp; <span v-if="lastName">{{lastName}}</span>
    </v-sheet>
  </v-card>
</template>

<style scoped>

</style>