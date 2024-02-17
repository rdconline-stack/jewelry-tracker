<script setup lang="ts">
interface Props {
  isRemaining: boolean
}
const emit = defineEmits([ 'close']);
const props = defineProps<Props>()
const minVal = 0;
const maxVal = 100;
const numberRules = [
  (v: number) => !v || v >= minVal || `លេខមិនអាចតូចជាង ${minVal}`,
  (v: number) => !v || v <= maxVal || `លេខមិនអាចធំជាង ${maxVal}`,
];

const loading = ref(false);
const submit = ref<any>(
    {
      photoUrl: null,
      materialCode: null,
      netLevel: null,
      weight: null,
      note: null,
      isRemaining: null,
    }
);
const onSubmit = () => {
  loading.value= true;
  console.log(submit.value)
  setInterval(()=>{
    loading.value= false;
    emit('close', submit);
  }, 700);
}
const validateForm = computed(()=>{
  if (submit.value.materialCode === null || submit.value.netLevel === null){
    return true;
  }
  if (submit.value.netLevel < 0 || submit.value.netLevel > 100 || submit.value.weight === null || submit.value.weight == 0){
    return true
  }
});
onMounted(()=>{
  submit.value.isRemaining = props.isRemaining;
})
</script>

<template>
  <v-card width="300">
    <v-card-title
        class="text-body-2 font-weight-bold"
        :class="isRemaining ? 'bg-red-darken-4' : ''"
        v-text="isRemaining ? 'ទទួលត្រលប់' : 'បន្ថែមលោះ'"
    ></v-card-title>
    <v-divider></v-divider>
    <v-card-text class="pa-2">
      <div class="d-flex align-center justify-center">
        <UtilUploadSingleImage
            :width="200"
            :height="160"
            @selected="args => {
              submit.photoUrl = args;
            }"
        />
      </div>
      <br>
      <v-row dense>
        <v-col cols="5">
          <v-select
              variant="outlined"
              density="compact"
              hide-details
              label="លោហះ"
              :items="['k', 's']"
              class="text-uppercase"
              v-model="submit.materialCode"
          ></v-select>
        </v-col>
        <v-col>
          <v-text-field
              variant="outlined"
              density="compact"
              label="កម្រិត"
              type="number"
              :rules="numberRules"
              v-model="submit.netLevel"
              hide-spin-buttons
          >
            <template v-slot:append-inner>
              %
            </template>
          </v-text-field>
        </v-col>
      </v-row>
      <v-text-field
          label="ទម្ងន់លោះ"
          density="compact"
          variant="outlined"
          type="number"
          hide-spin-buttons
          v-model="submit.weight"
          :class="submit.weight < 0 ? 'text-error' :
                  submit.weight == 0 ? '' : 'text-indigo'"
          class="font-weight-bold"
      ></v-text-field>
      <v-textarea
          label="ចំណាំ"
          density="compact"
          variant="outlined"
          rows="2"
          hide-details
          v-model="submit.note"
      ></v-textarea>
    </v-card-text>
    <v-divider></v-divider>
    <v-card-actions>
      <v-btn
          text="close"
          variant="text"
          color="error"
          @click="emit('close')"
      ></v-btn>
      <v-spacer></v-spacer>
      <v-btn
          variant="flat"
          color="indigo"
          text="submit"
          :loading="loading"
          :disabled="validateForm"
          @click="onSubmit"
      ></v-btn>
    </v-card-actions>
  </v-card>
</template>

<style scoped>

</style>