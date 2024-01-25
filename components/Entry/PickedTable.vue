<script setup lang="ts">
import {useSum} from '@vueuse/math'
import {SubmitListData} from "~/utils/base";

const headers = ref([
  {align: 'start', key: 'index', sortable: false},
  {align: 'start', key: 'code', sortable: false},
  {align: 'center', key: 'photo', sortable: false},
  {align: 'center', key: 'weight', sortable: false},
  {align: 'start', key: 'size', sortable: false},
  {align: 'end', key: 'action', sortable: false},

])
const submit = inject<SubmitListData | any>('submit');
const onRemove = (i: number) => {
  submit.value.jewelries.splice(i, 1)
}

const totalSum = computed(() => {
  const sumWeight: Ref<number> = useSum(submit.value.jewelries.map((j: any) => j.weightInit));
  return sumWeight;
});


</script>

<template>
  <v-data-table-virtual
      no-filter=""
      :headers="headers"
      :items="(submit.jewelries || [])"
      :height="$vuetify.display.height - 200"
  >
    <template v-slot:top>
      <div class="pa-3 bg-indigo d-flex flex-row justify-space-between align-center">
        <v-badge
            :content="submit.jewelries?.length"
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
      <v-sheet width="200">
        <span>{{ item.code }}</span>
        <br>
        <strong>{{ item.orderInvoice }}</strong>
      </v-sheet>
    </template>
    <template v-slot:item.photo="{item}">
      <div class="d-flex flex-row justify-center">
        <UtilImage
            :height="80"
            :width="130"
            :src="item.avatarUrl"
            :cover="true"
        />
      </div>
    </template>
    <template v-slot:item.weight="{item}">
      <v-sheet width="50">
        <strong class="text-indigo">{{ item.weight_init }}</strong>
      </v-sheet>
    </template>
    <template v-slot:item.size="{item}">
      <v-sheet width="100">
        <strong>{{ item.grade }}-</strong>{{ item.size }}
        <br>
        <v-chip
            label=""
            variant="flat"
            :color="item.materialCode === 'S' ? 'grey' : 'warning' "
            class="font-weight-bold"
            :text="item.materialCode +'-'+item.netLevel+'%'"
        >
        </v-chip>
      </v-sheet>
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
        <v-divider vertical="" class="mx-5"></v-divider>
        <v-sheet class="flex-fill">
          <v-btn block="" color="indigo">submit</v-btn>
        </v-sheet>
      </div>
    </template>
  </v-data-table-virtual>
</template>

<style scoped>

</style>