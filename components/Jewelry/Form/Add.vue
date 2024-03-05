<script setup lang="ts">
const emit = defineEmits(['close']);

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
const categoryList = await useJewelry().categories();
const materialList = await useMaterial().list();
const validateForm = computed(() => {
  if (submitData.value.code === null
      || submitData.value.netLevel === null
      || submitData.value.weightInit === null
      || submitData.value.customerId === null
      || submitData.value.photoUrl === null
      || submitData.value.weightInit <= 0
  ) {
    return true;
  }
});
const onClearCategory = () => {
  submitData.value.code = null;
}
const onSubmit = async () => {
  // const response = await useJewelry().add(submitData.value);
  // console.log(response.value);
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
          <UtilUploadSingleImage
              width="195" height="150"
              @selected="args => {
                submitData.photoUrl = args
              }"
          />
        </v-sheet>
        <div class="flex-fill pa-2">
          <div class="d-flex flex-row align-center">
            <v-sheet
                width="240"
            >
              <v-select
                  label="ប្រភេទគ្រឿង"
                  variant="outlined"
                  density="comfortable"
                  prepend-inner-icon="mdi-shape-outline"
                  v-model="submitData.categoryId"
                  @click:clear="onClearCategory"
                  clearable
                  :items="categoryList"
                  item-value="id"
              ></v-select>
            </v-sheet>
            &nbsp;
            &nbsp;
            <v-sheet width="200">
              <v-text-field
                  label="កូដ"
                  variant="outlined"
                  density="comfortable"
                  prepend-inner-icon="mdi-counter"
                  class="font-weight-bold"
                  reverse
                  v-model="submitData.code"
                  :disabled="!submitData.categoryId"
              ></v-text-field>
            </v-sheet>

          </div>
          <div class="d-flex flex-row align-center">
            <v-sheet
                width="160"
            >
              <v-select
                  label="លោហះ"
                  variant="outlined"
                  density="comfortable"
                  prepend-inner-icon="mdi-gold"
                  class="text-uppercase"
                  item-value="code"
                  clearable
                  :items="materialList"
                  @click:clear="submitData.netLevel = null"
                  v-model="submitData.materialCode"
              ></v-select>
            </v-sheet>
            <v-sheet width="110">
              <v-text-field
                  label="កម្រិត"
                  variant="outlined"
                  density="comfortable"
                  type="number"
                  hide-spin-buttons
                  v-model="submitData.netLevel"
                  :disabled="!submitData.materialCode"
                  :rules="[
                      v => !!v || 'តូ្រវបញ្ជូល',
                      v => v >= 0 || '0-100',
                      v => v <= 100 || '0-100',
                      ]"
              >
                <template #append-inner>
                  <span>%</span>
                </template>
              </v-text-field>
            </v-sheet>
            <v-sheet width="160" class="ml-2">
              <v-text-field
                  variant="outlined"
                  density="comfortable"
                  type="number"
                  label="ទម្ងន់គ្រឿង"
                  class="font-weight-bold"
                  :rules="[
                      v => !!v || 'ត្រូវតែមាន',
                      v => v > 0 || 'ត្រូវតែធំជាង 0'
                  ]"
                  clearable
                  reverse
                  hide-spin-buttons
                  v-model="submitData.weightInit"
              ></v-text-field>
            </v-sheet>
          </div>
          <div class="pt-2">
            <UtilSelectCustomer
                @selected="args => {
                    submitData.customerId = args.value[0].id;
                    console.log(args)
                  }"
                @clear="submitData.customerId = null"
            />
          </div>
          <div>
            <v-textarea
                rows="2"
                label="ចំណាំ"
                variant="outlined"
                density="comfortable"
                hide-details
                v-model="submitData.note"
            ></v-textarea>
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