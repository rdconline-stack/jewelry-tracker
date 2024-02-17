<script setup lang="ts">

const dialog = ref(false);

const submit = ref<any>({
  sendTo: null,
  photos: [],
  picks: [],
});

provide('submit', submit);
const {data: entryTypes} = await useFetch('/api/entry-category');
const selectedTypeValue = ref<string>();
const onDialog = (type: string) => {
  selectedTypeValue.value = type;
  dialog.value = true;
}
watchEffect(()=> {
  console.log(entryTypes.value)
})
</script>

<template>
  <div class="d-flex flex-row justify-space-between align-center pr-2">
    <EntryFilter/>
    <div>
      <v-menu>
        <template v-slot:activator="{props}">
          <v-btn v-bind="props" append-icon="mdi-arrow-down">
            បង្កើតបញ្ជីថ្មី
          </v-btn>
        </template>
        <template #default>
          <v-list density="comfortable" class="pa-0">
            <template v-for="type in entryTypes">
              <v-list-item
                  class="text-body-2 "
                  :class="`bg-${type.color}`"
                  @click="onDialog(type.id)"
              >
                <template #prepend>
                  {{ type.title }}
                </template>
                <template #append>
                  <v-icon>{{ type.icon }}</v-icon>
                </template>
              </v-list-item>
              <v-divider></v-divider>
            </template>
          </v-list>
        </template>
      </v-menu>
    </div>
    <v-dialog
        v-model="dialog"
        fullscreen
        :scrim="false"
        transition="dialog-bottom-transition"
    >
      <EntryAdd
          :type="selectedTypeValue"
          @close="dialog=false"
      />
    </v-dialog>


  </div>
  <v-divider></v-divider>
  <EntryTable/>
</template>

<style scoped>
</style>