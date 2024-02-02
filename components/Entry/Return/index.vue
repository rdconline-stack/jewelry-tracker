<script setup lang="ts">

const props = defineProps(['item']);
const emit = defineEmits(['close']);
const step = ref(1);
const items = ref([
  'រូបភាពក្រដាសបញ្ជី',
  'សរុប',
]);

const submitData = ref<any>(
    {
      referenceUrl: null,
      services: []
    }
);
const services = ref([
  {
    code: 'pol',
    title: 'សៃណៃ ក្រឡុក',
  },
  {
    code: 'sn',
    title: 'ខាត់'
  },
  {
    code: 'shk',
    title: 'ឆក់ ប៉ូលា'
  },
  {
    code: 'set',
    title: 'ដាំ'
  },
  {
    code: 'pol2',
    title: 'ប៉ូលាសម្រេច'
  }
]);
const serviceModel = ref<any>(
    {
      weightLatest: 0,
      service: null,
      weightUpdate: null,
    }
)
onMounted(() => {
  if (submitData.value.services.length === 0) {
    serviceModel.value.weightLatest = props.item.weightInit;
  } else {
    serviceModel.value.weightLatest = submitData.value.services[submitData.value.services.length - 1].weightUpdate;
  }
})
const addToServiceList = () => {
  submitData.value.services.push({...serviceModel.value})
  serviceModel.value.weightLatest = submitData.value.services[submitData.value.services.length - 1].weightUpdate;
  serviceModel.value.service = null;
  serviceModel.value.weightUpdate = null
}
const removeIndex = (i: number) => {
  submitData.value.services.splice(i, 1);
  if (submitData.value.services.length === 0) {
    serviceModel.value.weightLatest = props.item.weightInit;
  } else {
    serviceModel.value.weightLatest = submitData.value.services[submitData.value.services.length - 1].weightUpdate;
  }
};

const validateForm = computed(() => {
  return false;
});
const onSubmit = () => {
  console.log('service detail: ', submitData.value.services);
  console.log('reference url:', submitData.value.referenceUrl);
}

</script>

<template>
  <div v-if="item">
    <v-card max-width="1000">
      <v-card-title class="text-body-1 font-weight-bold">
        {{ `ទទួលត្រលប់គ្រឿង - ${item.code}` }}
      </v-card-title>
      <v-divider></v-divider>
      <v-card-text class="pa-0">
        <v-stepper
            elevation="0"
            width="800"
            :items="items"
            v-model="step"
            show-actions
        >
          <template v-slot:item.1>
            <v-sheet height="480" class="d-flex flex-row">
              <div class="d-flex flex-column align-center">
                <strong>រូបភាពក្រដាសបញ្ជី</strong>
                <br>
                <UtilUploadSingleImage
                    :width="220"
                    :height="200"
                    @selected="args => {
                      submitData.referenceUrl = args;
                    }"
                />
                <br>
                <div>ទម្ងន់ដើម៖ <b>{{ item.weightInit }}</b></div>
              </div>
              &emsp;
              <div class="d-flex flex-column align-center flex-fill ">
                <strong>សេវាកម្មពីជាង និងទម្ងន់</strong>
                <br>
                <v-list
                    class="w-100 overflow-y-auto pa-0"
                    border
                    height="420"
                    density="comfortable"
                >
                  <template v-for="(service, i) in submitData.services">
                    <v-list-item>
                      <template v-slot:default>
                        <v-row dense class="" align="center">
                          <v-col cols="5">
                            {{ i + 1 }}. <b>{{ service.service }}</b>
                          </v-col>
                          <v-col cols="4">
                            {{ service.weightLatest + ' => ' + service.weightUpdate }}

                          </v-col>
                          <v-col align-self="center" align="end">
                            <b
                                :class="service.weightUpdate - service.weightLatest >= 0 ? 'text-indigo' : 'text-error'"
                                class="text-right"
                            >
                              {{ service.weightUpdate - service.weightLatest }}
                            </b>
                          </v-col>
                          <v-col align="end">
                            <v-btn
                                v-if="submitData.services.length - 1 === i"
                                icon="mdi-close-circle"
                                variant="text"
                                size="small"
                                color="error"
                                @click="removeIndex(i)"
                            ></v-btn>
                          </v-col>
                        </v-row>
                      </template>
                    </v-list-item>
                    <v-divider></v-divider>
                  </template>
                  <v-list-item class="px-1">
                    <v-dialog width="auto">
                      <template v-slot:activator="{props}">
                        <v-btn
                            block
                            append-icon="mdi-plus"
                            v-bind="props"
                        >
                          បន្ថែមសេវាកម្ម
                        </v-btn>
                      </template>
                      <template v-slot:default="{isActive}">
                        <v-card width="300">
                          <v-card-title class="text-body-2 font-weight-bold">
                            សេវាកម្ម &ទម្ងន់
                          </v-card-title>
                          <v-divider></v-divider>
                          <v-card-text class="pa-3">
                            <v-text-field
                                label="ទម្ងន់ចុងក្រោយ"
                                variant="outlined"
                                readonly
                                :model-value="serviceModel.weightLatest"
                            ></v-text-field>
                            <v-select
                                label="សេវាកម្ម"
                                variant="outlined"
                                :items="services"
                                v-model="serviceModel.service"
                            ></v-select>
                            <v-text-field
                                label="ទម្ងន់Update"
                                variant="outlined"
                                hide-details
                                type="number"
                                v-model="serviceModel.weightUpdate"
                                hide-spin-buttons
                            >
                              <template v-slot:append-inner>
                                <div
                                    :class="serviceModel.weightUpdate - serviceModel.weightLatest >= 0 ? 'text-indigo' : 'text-error'"
                                >{{ serviceModel.weightUpdate - serviceModel.weightLatest }}
                                </div>
                              </template>
                            </v-text-field>
                          </v-card-text>
                          <v-divider></v-divider>
                          <v-card-actions>
                            <v-btn
                                block
                                variant="flat"
                                :disabled="serviceModel.service === null || serviceModel.weightUpdate=== null"
                                @click="()=> {
                                  addToServiceList();
                                  isActive.value = false;
                                }"
                            >Add
                            </v-btn>
                          </v-card-actions>
                        </v-card>
                      </template>
                    </v-dialog>
                  </v-list-item>
                  <v-divider></v-divider>
                </v-list>
              </div>
            </v-sheet>
            <v-divider></v-divider>
          </template>
          <template v-slot:item.2>
            <v-sheet class="d-flex flex-row justify-lg-space-around" height="480">
              <div class="d-flex flex-column align-center">
                <strong>រូបភាពលើជញ្ជីង</strong>
                <br>
                <UtilUploadSingleImage
                    :width="220"
                    :height="200"
                />
              </div>
              <div class="d-flex flex-column align-center">
                <strong>រូបភាពបញ្ជប់</strong>
                <br>
                <UtilUploadSingleImage
                    :width="220"
                    :height="200"
                />
              </div>
            </v-sheet>
          </template>
        </v-stepper>
      </v-card-text>
      <v-divider></v-divider>
      <v-card-actions>
        <v-btn
            variant="tonal"
            color="error"
            text="close"
            @click="args => {
              emit('close');
              submitData.referenceUrl = null;
              submitData.services = null;
            }"
        ></v-btn>
        <v-spacer></v-spacer>
        <v-btn
            variant="flat"
            color="indigo"
            :disabled="validateForm"
            text="submit"
            append-icon="mdi-arrow-down-thick"
            @click="onSubmit"
        ></v-btn>
      </v-card-actions>
    </v-card>
  </div>

</template>

<style scoped>

</style>