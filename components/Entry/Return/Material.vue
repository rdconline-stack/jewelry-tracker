<script setup lang="ts">
interface Props {
  item: any
}
const props = defineProps<Props>();
const emit = defineEmits({
  close: null,
});
const {data: items} = await useFetch('/api/entry-return');
</script>

<template>
  <v-card
      width="500"
      variant="flat"
  >
    <v-card-title
        class="text-body-2"
        v-text="`ទទួលត្រលប់សម្រាប់៖ ${item.id}`"
    ></v-card-title>
    <v-divider></v-divider>
    <v-card-text class="pa-0">
      <v-list height="450" class="pa-0 overflow-y-auto">
        <v-list-item>
          <v-btn
            block
            variant="tonal"
            color="error"
            text="ទទួលត្រលប់"
            append-icon="mdi-arrow-down"
            ></v-btn>
        </v-list-item>
        <v-divider></v-divider>
        <template v-for="(item, index) in items">
          <v-list-item>
            <template #prepend>{{index + 1}}. {{}}</template>
          </v-list-item>
          <v-divider></v-divider>
        </template>
      </v-list>
    </v-card-text>
    <v-divider></v-divider>
    <v-card-actions>
      <v-btn
        text="close"
        variant="text"
        @click="emit('close')"
        >
      </v-btn>
    </v-card-actions>
  </v-card>
</template>

<style scoped>

</style>