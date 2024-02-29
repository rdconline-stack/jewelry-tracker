<script setup lang="ts">
const emit = defineEmits(['close']);

// const submitData = ref<Jewelry>({
//   categoryId: null,
//   photoUrl: null,
//   code: null,
//   color: null,
//   materialCode: null,
//   weightInit: null,
//   netLevel: null,
//   customerId: null,
//   note: null
// })
const submitData = ref<Jewelry>({
  categoryId: null,
  photoUrl: null,
  code: null,
  color: null,
  materialCode: null,
  netLevel: null,
  weightInit: null,
  customerId: null,
  note: null
})
const loading = ref(false);
const validateForm = computed(()=> {
  return true;
})
const onSubmit = async () => {
  const response = await useJewelry().add(submitData.value);
  console.log(response.value);
  console.log(submitData.value)
}
</script>

<template>
  <v-form ref="form">
    <v-card>
      <v-card-title class="text-body-2 font-weight-bold text-indigo">
        <v-icon>mdi-plus</v-icon>
        <span>បង្កើតគ្រឿងជួសជុលថ្ងី</span>
      </v-card-title>
      <v-divider></v-divider>
      <v-card-text class="pa-1 d-flex flex-row justify-center">
        <v-sheet width="200" class="text-center">
          <UtilUploadSingleImage width="195" height="150"/>
        </v-sheet>
        <div class="flex-fill pa-2">
          <div class="d-flex flex-row align-center">
            <v-sheet
                width="220"
            >
              <v-select
                  label="ប្រភេទគ្រឿង"
                  variant="outlined"
                  density="comfortable"
                  hide-details
                  prepend-inner-icon="mdi-shape-outline"
                  v-model="submitData.categoryId"
              ></v-select>
            </v-sheet>
            &nbsp;
            &nbsp;
            <v-sheet width="220">
              <v-text-field
                  label="កូដ"
                  variant="outlined"
                  density="comfortable"
                  prepend-inner-icon="mdi-counter"
                  class="font-weight-bold"
                  reverse
                  hide-details
              ></v-text-field>
            </v-sheet>
          </div>
        </div>
      </v-card-text>
      <v-divider></v-divider>
      <v-card-actions>
        <v-btn
            variant="text"
            text="close"
            @click="emit('close')"
        ></v-btn>
        <v-spacer></v-spacer>
        <v-btn
            variant="elevated"
            color="indigo"
            text="រក្សាទុក"
            append-icon="mdi-arrow-down"
            :disabled="validateForm"
            :loading="loading"
            @click="onSubmit"
        ></v-btn>
      </v-card-actions>
    </v-card>
  </v-form>
</template>

<style scoped>

</style>