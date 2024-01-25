<script setup lang="ts">
const props = defineProps(['label']);
const emits = defineEmits(['filter'])
const net = ref(null);
const materialCode = ref(null);
const weight = ref(null);
const minVal = 0;
const maxVal = 100;
const view = ref<string>();
const numberRules = [
  (v: number) => !v || v >= minVal || `លេខមិនអាចតូចជាង ${minVal}`,
  (v: number) => !v || v <= maxVal || `លេខមិនអាចធំជាង ${maxVal}`,
];
const weightRules = [
  (v: number) => !v || v >= 0 || 'ទម្ងន់មិនអាចតូចជាង ០'
];
const show = () => {
  view.value = `${materialCode.value || ''} ${net.value ? `-${net.value}%` : ''}${weight.value ? `(${weight.value}lbs)` : ''}`
};
</script>

<template>
  <v-dialog width="auto" persistent="">
    <template v-slot:activator="{props}">
      <v-text-field
          variant="outlined"
          density="comfortable"
          :label="label || 'សមាសភាពគ្រឿង'"
          :model-value="view"
          readonly=""
          hide-details
      >
        <template v-slot:append-inner>
          <v-btn icon="mdi-arrow-up-box" variant="text" v-bind="props"></v-btn>
        </template>
      </v-text-field>
    </template>
    <template v-slot:default="{isActive}">
      <v-card width="400">
        <v-card-title class="text-body-1">
          {{ label || 'សមាសភាពគ្រឿង' }}
        </v-card-title>
        <v-divider></v-divider>
        <v-card-text class="pa-3">
          <v-row dense="">
            <v-col>
              <v-select
                  label="វត្ថុធាតុ"
                  density="compact"
                  color="primary"
                  variant="outlined"
                  :items="['K','S']"
                  clearable=""
                  v-model="materialCode"
              >
              </v-select>
            </v-col>
            <v-col>
              <v-text-field
                  label="ភាគរយ"
                  density="compact"
                  color="primary"
                  variant="outlined"
                  :rules="numberRules"
                  v-model="net"
                  type="number"
              >
                <template v-slot:append-inner>
                  %
                </template>
              </v-text-field>
            </v-col>
          </v-row>
          <v-row dense="">
            <v-col>
              <v-text-field
                  label="ទម្ងន់"
                  color="primary"
                  variant="outlined"
                  type="number"
                  :rules="weightRules"
                  v-model="weight"
              >
                <template v-slot:append-inner>
                  lbs
                </template>
              </v-text-field>
            </v-col>
          </v-row>
        </v-card-text>
        <v-divider></v-divider>
        <v-card-actions>
          <v-btn
              block=""
              @click="()=>{
                isActive.value = false;
                emits('filter', {
                  materialCode,
                  net,
                  weight
                });
                show();
              }"
          >
            ច្រោះ
          </v-btn>
        </v-card-actions>
      </v-card>
    </template>
  </v-dialog>
</template>

<style scoped>

</style>