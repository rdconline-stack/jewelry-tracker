<script setup lang="ts">
interface Props {
  init: number;
  spare: number;
  jeweller: number;
  added: number;
  remaining: number;
  update: number;
}

const props = defineProps<Props>();
</script>

<template>
  <v-card width="260" height="70" elevation="5" class="text-body-2">
    <v-card-text class="pa-1 d-flex flex-row">
      <div class="d-flex flex-column text-left">
        <div>ដើម៖ <b>{{ init }}</b></div>
        <div>សល់៖ <span class="text-error">{{ spare }}</span></div>
        <div>នៅជាង៖ {{ jeweller }}</div>
      </div>
     <v-sheet width="20"></v-sheet>
      <div class="d-flex flex-column text-left">
        <div>បន្ថែម៖ <span>{{ added || 0}}</span></div>
        <div>ទទួល៖ <span>{{ remaining }}</span></div>
        <div>ចុងក្រោយ៖ {{ update }}</div>
      </div>
    </v-card-text>
  </v-card>
</template>

<style scoped>

</style>