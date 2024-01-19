<script setup lang="ts">
import type {User} from "~/utils/util";

const user: Ref<User> = ref({
  firstName: 'Chhorn',
  lastName: 'Sarun',
  avatarUrl: '',
  role: 'Dev nuxt',
  id: 4
})
</script>

<template>
  <div class="pa-2">
  </div>
</template>

<style scoped>

</style>