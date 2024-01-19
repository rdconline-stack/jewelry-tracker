<script setup lang="ts">
import type {Jewelry} from "~/utils/util";
interface Props {
  height?: number,
  items?: Jewelry[],
}
// const props = defineProps({
//   height: Number,
// })
const props = defineProps<Props>()
const headers = ref([
  {title: 'Code', align: 'start', key: 'name'},
  {title: 'Photo', align: 'center', key: 'photo', sortable: false},
  {title: 'ទំហំ', align: 'start', key: 'size', sortable: false},
  {title: 'ទម្ងន់ដើម', align: 'end', key: 'weightUnit'},
  {title: 'ទម្ងន់កែប្រែ', align: 'end', key: 'weightUpdate'},
  {title: 'ទទួលត្រលប់', align: 'end', key: 'isBacked', sortable: false},
]);
const jewelries = ref<Jewelry[]>([
  {
    code: 'RDR-6165E2X-NR-002',
    orderInvoice: 'ORD24157',
    grade: 'B2',
    size: '15',
    avatarUrl: 'https://uge6gadyak.execute-api.ap-southeast-1.amazonaws.com/c2/img/?path=testjw1703755463110.PNG&width=&height=&quot;',
    weightUnit: 110,
    materialCode: 'K',
    netLevel: 100,
    weightUpdate: 112,
  },
  {
    code: 'RDR5443-NR-002',
    orderInvoice: 'ORD24085',
    grade: 'B2',
    size: '12',
    avatarUrl: 'https://uge6gadyak.execute-api.ap-southeast-1.amazonaws.com/c2/img/?path=testjw1704862128870.PNG&width=&height=&quot;',
    weightUnit: 570,
    materialCode: 'K',
    netLevel: 30,
    weightUpdate: 580
  }
])
</script>

<template>
  <v-data-table-virtual
      :headers="headers"
      :items="jewelries"
      :height="height || 400"
      fixed-header=""
      item-value="code"
  >
    <template v-slot:item.name="{item, index}">
      {{ index + 1 + '.' + item.code }}
      <div class="font-weight-bold">
        &nbsp; &nbsp; {{item.orderInvoice}}
      </div>
    </template>
    <template v-slot:item.photo="{item}">
      <UtilImage
          :width="130"
          :src="item.avatarUrl"
          :cover="true"
          :dialog="true"
      />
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
    <template v-slot:item.weightUpdate="{item}">
      <span class="font-weight-bold">{{item.weightUpdate}}</span>
    </template>
    <template v-slot:item.isBacked="{item}">
<!--      <v-chip-->
<!--          class="ma-2"-->
<!--          color="teal"-->
<!--          prepend-icon="mdi-checkbox-marked-circle"-->
<!--          :model-value="true"-->
<!--          label=""-->
<!--      >-->
<!--        បានត្រលប់-->
<!--      </v-chip>-->
      <v-chip
          class="ma-2"
          color="error"
          prepend-icon="mdi-circle-slice-5"
          :model-value="true"
          label=""
      >
        នៅជាង
      </v-chip>
    </template>
  </v-data-table-virtual>
</template>

<style scoped>

</style>