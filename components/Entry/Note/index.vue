<script setup lang="ts">
import type {Header} from "~/types/type";

interface Props {
  item: any
}

const props = defineProps<Props>();
const emit = defineEmits(['close'])
const {data: items} = await useFetch<Note>('/api/entry_note', {
  method: 'GET',
  params: {
    entryId: props.item.id
  }
});
const headers: Header[] = [
  {
    title: 'No',
    key: 'index',
    width: 20,
    sortable: false,
    align: 'center'
  },
  {
    title: 'ប្រភេទ',
    key: 'type',
    width: 120,
    sortable: false,
    align: 'start'
  },
  {
    title: 'កាលបរិច្ឆេទ',
    key: 'createdAt',
    sortable: false,
    align: 'center'
  },
  {
    title: 'បង្កើតដោយ',
    key: 'createdBy',
    sortable: false,
    align: 'center'
  },
  {
    title: 'ទម្ងន់ដើមកញ្ជប់',
    key: 'weightInit',
    value: 'weight',
    sortable: false,
    align: 'end'
  }
];
const staffMap = await useStaff().map();
</script>

<template>
  <v-card
  >
    <v-card-title class="text-body-2">
      ដំណើរការទាំងអស់របស់កញ្ចប់ <b>{{item.entryNumber}}</b>
    </v-card-title>
    <v-divider></v-divider>
    <v-card-text class="pa-0">
      <v-data-table-virtual
          :headers="headers"
          :items="items"
          height="500"
          fixed-header
      >
        <template #item.index="{index}">
          {{index + 1}}.
        </template>
        <template #item.type="{value}">
          <v-chip
              variant="tonal"
              :text="value"
          >
          </v-chip>
        </template>
        <template #item.createdAt="{value}">
          <UtilDateView
              :date="value"
              format="DD/MM/YYYY hh:mm"
          />
        </template>
        <template #item.createdBy="{value}">
          <UtilUser
              :first-name="staffMap[value]?.name"
              :last-name="`${staffMap[value]?.nickname ? '('+ staffMap[value].nickname + ')' : ''}`"
              :avatar-url="staffMap[value]?.avatarUrl"
          />
        </template>
      </v-data-table-virtual>
    </v-card-text>
    <v-divider></v-divider>
    <v-card-actions>
      <v-btn
          variant="tonal"
          text="close"
          color="error"
          @click="emit('close')"
      ></v-btn>
    </v-card-actions>
  </v-card>
</template>

<style scoped>

</style>