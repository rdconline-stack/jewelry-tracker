<script setup lang="ts">
interface Props {
  item: any;
}

const props = defineProps<Props>();
const emit = defineEmits(['close']);
const headers = ref([
  {title: 'រូបភាព', align: 'center', key: 'photo', sortable: false, width: 110},
  {title: 'ទម្ងន់សល់', align: 'start', key: 'weight', sortable: false},
  {title: 'បន្ថែមឲ្យជាង', align: 'end', key: 'action', sortable: false},
]);

const {data: items} = await useFetch('/api/entry-detail', {
  method: 'GET',
  params: {
    entryId: props.item.id,
  }
});
if (items.value) {
  items.value = items.value.filter(it => it.weightSpare > 0);
}
const submitData = ref<any>({
  id: null,
  code: null,
  weight: 0,
  date: null,
  note: null,
});
const minVal = 0;
const maxVal = ref(0);
const loading = ref(false);
const numberRules = [
  (v: number) => !v || v >= minVal || `លេខមិនអាចតូចជាង ${minVal}`,
  (v: number) => !v || v <= maxVal.value || `លេខមិនអាចធំជាងដើម ${maxVal.value}`,
];
const addedWeight = ref<any>([]);
const onSubmitAdd = () => {
  submitData.value.date = new Date();
  if (submitData.value.id){
    addedWeight.value.push({...submitData.value});
  }
  console.log(addedWeight.value);
}
</script>

<template>
  <v-card width="1000">
    <v-card-title class="text-body-2 font-weight-bold">
      គ្រឿងសល់តាមផ្នែក
      {{ item.entryNumber }}
    </v-card-title>
    <v-divider></v-divider>
    <v-card-text class="pa-0">
      <v-row dense>
        <v-col cols="5">
          <v-data-table-virtual
              border
              :headers="headers"
              height="500"
              :items="items"
              item-value="name"
          >
            <template #no-data>
              <span class="text-error">គ្មានគ្រឿងសល់ទេ</span>
            </template>
            <template v-slot:item.photo="{item}">
              <UtilImage :src="item.initPhotoUrl"/>
            </template>
            <template v-slot:item.weight="{item}">
              <div class="font-weight-bold">{{ item.code }}</div>
              <div>ទម្ងន់សល់៖ <b class="text-error">{{ item.weightSpare }}</b></div>
            </template>
            <template v-slot:item.action="{item}">
              <v-dialog
                  width="auto"
                  persistent
              >
                <template v-slot:activator="{props}">
                  <v-btn
                      variant="text"
                      text="បន្ថែម"
                      append-icon="mdi-plus"
                      color="indigo"
                      v-bind="props"
                      @click="() => {
                        maxVal = item.weightSpare;
                        submitData.id = item.id;
                        submitData.code = item.code;
                      }"
                  ></v-btn>
                </template>
                <template #default="{isActive}">
                  <v-card width="300">
                    <v-card-title class="text-body-2">
                      បន្ថែមទម្ងន់ <b>{{item.code}}</b>
                    </v-card-title>
                    <v-divider></v-divider>
                    <v-card-text class="pa-3">
                      <v-text-field
                          variant="outlined"
                          density="compact"
                          label="ទម្ងន់សល់"
                          v-model="item.weightSpare"
                          readonly
                      ></v-text-field>
                      <v-text-field
                          variant="outlined"
                          label="ទម្ងន់ផ្តល់បន្ថែម"
                          density="compact"
                          class="font-weight-bold"
                          type="number"
                          :rules="numberRules"
                          v-model="submitData.weight"
                      >
                      </v-text-field>
                      <v-textarea
                          variant="outlined"
                          label="ចំណាំ"
                          rows="2"
                          hide-details
                          v-model="submitData.note"
                      ></v-textarea>
                    </v-card-text>
                    <v-divider></v-divider>
                    <v-card-actions>
                      <v-btn
                          variant="text"
                          color="error"
                          text="close"
                          @click="() => {
                           isActive.value = false
                           submitData.weight = 0;
                           submitData.note = null;
                          }"
                      ></v-btn>
                      <v-spacer></v-spacer>
                      <v-btn
                        variant="elevated"
                        color="indigo"
                        text="បន្ថែម"
                        :disabled="submitData.weight > item.weightSpare || submitData.weight <= 0"
                        append-icon="mdi-plus"
                        :loading="loading"
                        @click=" async ()=> {
                          await onSubmitAdd();
                          isActive.value = false;
                        }"
                      ></v-btn>
                    </v-card-actions>
                  </v-card>
                </template>
              </v-dialog>
            </template>
          </v-data-table-virtual>
        </v-col>
        <v-col>
          <div class="pr-2">
            <EntrySpareAddWeight
                :items="addedWeight"
            />
          </div>
        </v-col>
      </v-row>
    </v-card-text>
    <v-divider></v-divider>
    <v-card-actions>
      <v-btn
          text="close"
          variant="text"
          color="error"
          @click="emit('close')"
      ></v-btn>
    </v-card-actions>
  </v-card>
</template>

<style scoped>

</style>