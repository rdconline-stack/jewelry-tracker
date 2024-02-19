<script setup lang="ts">
import {useSum} from '@vueuse/math'

const headers = ref([
  // {align: 'start', key: 'index', sortable: false},
  {align: 'start', key: 'code', sortable: false},
  {align: 'center', key: 'photo', sortable: false, width: 120},
  {align: 'center', key: 'weight', sortable: false},
  {align: 'start', key: 'size', sortable: false},
  {align: 'center', key: 'note', sortable: false},
  {align: 'end', key: 'action', sortable: false},

])
const loading = ref(false);
const submit = inject<any>('submit');
const onRemove = (i: number) => {
  submit.value.picks.splice(i, 1)
}

const totalSum = computed(() => {
  if (submit.value.picks) {
    const sumWeight: Ref<number> = useSum(submit.value.picks.map((j: any) => j.weightInit));
    return sumWeight;
  }
  return 0;
});
const validateSubmit = computed(() => {
  if (submit.value.sendTo === null || submit.value.picks.length === 0)
    return true;
})
const onSubmit = () => {
  loading.value = true;
  setInterval(()=> {
    loading.value = false
  }, 1500)
  console.log(submit.value)
}


</script>

<template>
  <v-data-table-virtual
      no-filter
      :headers="headers"
      :height="$vuetify.display.height - 200"
      :items="submit.picks"
      class="elevation-5"

  >
    <template v-slot:top>
      <div class="pa-3 bg-indigo d-flex flex-row justify-space-between align-center">
        <v-badge
            :content="submit.picks?.length"
        >
          <v-icon size="30">mdi-text-box-outline</v-icon>
        </v-badge>
        <v-spacer></v-spacer>
        <div>ទម្ងន់សរុប៖
          <v-chip width="120" class="font-weight-bold">{{ totalSum }}</v-chip>
        </div>
      </div>
      <v-divider></v-divider>
    </template>
    <template v-slot:item.index="{index}">
      {{ index + 1 }}.
    </template>
    <template v-slot:item.code="{item}">
      <v-sheet width="160">
        <span>{{ item.code }}</span>
        <br>
        <strong>{{ item.orderInvoice }}</strong>
      </v-sheet>
    </template>
    <template v-slot:item.photo="{item}">
      <div class="d-flex flex-row justify-center">
        <UtilImage
            :height="70"
            :width="110"
            :src="item.avatarUrl"
            :cover="true"
        />
      </div>
    </template>
    <template v-slot:item.weight="{item}">
      <v-sheet  max-width="90" class="d-flex flex-column align-start">
        <div>ដើម៖ <span class="text-indigo font-weight-bold">{{ item.weightInit }}</span></div>
        <div>ឲ្យជាង៖ {{item.weightJeweller}}</div>
        <div>*សល់៖ <b class="text-error">{{item.weightSpare}}</b></div>
      </v-sheet>
    </template>
    <template v-slot:item.size="{item}">
      <v-sheet width="80">
        <strong>{{ item.grade }}-</strong>{{ item.size }}
        <br>
        <v-chip
            label
            variant="flat"
            :color="item.materialCode === 'S' ? 'grey' : 'warning' "
            class="font-weight-bold"
            :text="item.materialCode +'-'+item.netLevel+'%'"
        >
        </v-chip>
      </v-sheet>
    </template>
    <template v-slot:item.note="{item}">
      <div class="d-flex align-center">
        <UtilNoteView
            :note="item.notes[0].description"
            :width="120"
        />
      </div>
    </template>
    <template v-slot:item.action="{item, index}">
      <v-btn
          icon="mdi-close-circle-outline"
          variant="text"
          color="error"
          @click="onRemove(index)"
      >
      </v-btn>
    </template>
    <template v-slot:no-data>
      <span>EMPTY</span>
    </template>
    <template v-slot:headers></template>
    <template v-slot:bottom>
      <v-divider></v-divider>
      <div class="d-flex flex-row align-center pa-3">
        <v-sheet width="300">
          <UtilPickedUser
              :label="'ផ្តល់ជូនជាង'"
              @selected="args => {
                submit.sendTo = args;
              }"
              @clear="arg => {
                submit.sendTo = null
              }"
          />
        </v-sheet>
        <v-divider vertical="" class="mx-5"></v-divider>
        <v-sheet>
          <UtilUploadMulti
              @selected="args => {
                submit.photos = args;
              }"
          />
        </v-sheet>
        <v-divider vertical class="mx-5"></v-divider>
        <v-sheet class="flex-fill">
          <v-btn
              block
              color="indigo"
              :disabled="validateSubmit"
              :loading="loading"
              @click="onSubmit"
          >submit</v-btn>
        </v-sheet>
      </div>
    </template>
  </v-data-table-virtual>
</template>

<style scoped>

</style>