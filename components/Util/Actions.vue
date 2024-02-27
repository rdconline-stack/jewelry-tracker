<script setup lang="ts">
import type {Action} from "~/types/action";

interface Props {
  lists: Action[];
  item: any
}
const props = defineProps<Props>();
</script>

<template>
  <v-menu location="left">
    <template v-slot:activator="{props}">
      <v-btn
          icon="mdi-more"
          variant="text"
          v-bind="props"
      ></v-btn>
    </template>
    <template v-slot:default>
      <v-list
          class="pa-0"
          density="comfortable"
      >
        <template v-for="action in lists">
          <v-list-item
              v-if="(action.showState ? item[action.showState] : !item[action.coverState])"
              class="text-body-2 font-weight-bold"
              @click="action.onChange(item)"
              :disabled="(
                        action.disableState ? item[action.disableState]
                        : !item[action.enableState]
                    )"
          >
            <template #prepend>
              {{ action.title }}
            </template>
            <template #append>
              <v-icon>{{ action.icon }}</v-icon>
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