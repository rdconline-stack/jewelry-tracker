<script setup lang="ts">

const languages = ref(
    useLocale().locales.map((lc: any) => {
      return {
        ...lc,
        onChange(item: any) {
          useLocale().setLocale(item.value);
          location.reload();
        }
      }
    })
);
</script>

<template>
  <v-menu location="left">
    <template v-slot:activator="{props}">
      <v-btn
          prepend-icon="mdi-translate"
          variant="text"
          v-bind="props"
      >
        <template #append>
          {{useLocale().getLocale().value}}
        </template>
      </v-btn>
    </template>
    <template v-slot:default>
      <v-list
          class="pa-0"
          density="comfortable"
      >
        <template v-for="action in languages">
          <v-list-item
              class="text-body-2 font-weight-bold"
              @click="action.onChange(action)"
          >
            <template #prepend>
              {{ action.title }}
            </template>
            <template #append>
              <v-icon v-text="action.value"></v-icon>
            </template>
          </v-list-item>
          <v-divider></v-divider>
        </template>
      </v-list>
    </template>
  </v-menu>
</template>

<style scoped>

</style>