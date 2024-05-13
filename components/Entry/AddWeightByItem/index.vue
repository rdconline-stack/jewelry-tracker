<script setup lang="ts">
interface Props {
  item: any
}

const props = defineProps<Props>();
const emit = defineEmits(['close']);
const headers = ref([
  {title: 'រូបភាព', align: 'center', key: 'photo', sortable: false, width: 110},
  {title: 'លេខកូដគ្រឿង', align: 'start', key: 'code', sortable: false},
  {title: 'ទម្ងន់បន្ថែម', align: 'end', key: 'action', sortable: false},
]);
const {data: items} = await useFetch('/api/entry-detail', {
  method: 'GET',
  params: {
    entryId: props.item.id,
  }
});
const submitWeightData = ref<any>({
  id: null,
  weight: null,
  note: null,
})
const onSubmitAddWeight = () => {
  console.log('submit weight:', submitWeightData.value);

}
const validateForm = [
  (value:number) => value > 0 || 'មិនអាចតូចជាង 0'
]

</script>

<template>
  <v-card width="500">
    <v-card-title class="text-body-2">
      <span>បន្ថែមគ្រឿងលើគ្រឿង <b>{{ item.entryNumber }}</b></span>
    </v-card-title>
    <v-divider></v-divider>
    <v-card-text class="pa-0">
      <v-data-table-virtual
          :headers="headers"
          :items="items"
          fixed-header
          height="500"
      >
        <template #item.photo="{item}">
          <UtilImage
              :src="item.initPhotoUrl"
              :width="100"
              :cover="true"
              :dialog="true"
          ></UtilImage>
        </template>
        <template #item.code="{value}">
          <strong>{{ value }}</strong>
        </template>
        <template #item.action="{item}">
          <v-dialog
              width="300"
              persistent
          >
            <template #activator="{props}">
              <v-btn
                  variant="text"
                  color="indigo"
                  text="បន្ថែមទម្ងន់"
                  size="small"
                  append-icon="mdi-plus"
                  v-bind="props"
                  @click="()=> {
                    submitWeightData.weight = null
                    submitWeightData.note = null
                  }"
              ></v-btn>
            </template>
            <template #default="{isActive}">
              <v-card>
                <v-card-title class="text-body-2">
                  <span>{{ item.code }}</span>
                </v-card-title>
                <v-divider></v-divider>
                <v-card-text class="pa-3">
                  <v-text-field
                      variant="outlined"
                      label="ទម្ងន់"
                      density="compact"
                      type="number"
                      hide-spin-buttons
                      :rules="validateForm"
                      v-model="submitWeightData.weight"
                  ></v-text-field>
                  <br>
                  <v-textarea
                      label="ចំណាំ"
                      variant="outlined"
                      rows="2"
                      density="compact"
                      hide-details
                      v-model="submitWeightData.note"
                  ></v-textarea>
                </v-card-text>
                <v-divider></v-divider>
                <v-card-actions>
                  <v-btn
                      variant="tonal"
                      text="close"
                      append-icon="mdi-close"
                      @click="isActive.value = false"
                  ></v-btn>
                  <v-spacer></v-spacer>
                  <v-btn
                      variant="elevated"
                      text="submit"
                      color="indigo"
                      :disabled="submitWeightData.weight <= 0"
                      @click="() => {
                        isActive.value = false;
                        submitWeightData.id = item.id;
                        onSubmitAddWeight();
                      }"
                  ></v-btn>
                </v-card-actions>
              </v-card>
            </template>
          </v-dialog>
        </template>
      </v-data-table-virtual>
    </v-card-text>
    <v-divider></v-divider>
    <v-card-actions>
      <v-btn
          @click="emit('close')"
          variant="tonal"
          color="error"
          text="close"
          append-icon="mdi-close"
      ></v-btn>
      <v-spacer></v-spacer>
    </v-card-actions>
  </v-card>
</template>

<style scoped>

</style>