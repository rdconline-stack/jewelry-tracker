<script setup lang="ts">
interface Props {
  item: any
}

const submit = ref<any>({})
const props = defineProps<Props>();
const emit = defineEmits(['close']);
const loading = ref(false);
const categoryMapById = await useEntryCategoryMap();
const onSubmit = () => {
  loading.value = true;
  setInterval(() => {
    loading.value = false;
    emit('close')
  }, 700)
}
</script>
<template>
  <v-card width="450">
    <v-card-title
        class="text-subtitle-1"
        :class="`text-${categoryMapById[item.categoryId].color}`">
      <span>ទទួលពីជាង</span>
      <span class="font-weight-bold text-black"> ( {{ item.entryNumber }} )</span>
      <v-chip
          size="small"
          :append-icon="categoryMapById[item.categoryId].icon"
          :text="categoryMapById[item.categoryId].title"
      ></v-chip>
    </v-card-title>
    <v-divider></v-divider>
    <v-card-text class="pa-2">
      <v-row dense class="ma-0">
        <v-col>
          <v-text-field
              label="ទម្ងន់ដើម"
              variant="outlined"
              density="compact"
              class="font-weight-bold"
              hide-details
              readonly
              v-model="item.weightInit"
          ></v-text-field>
        </v-col>
        <v-col>
          <v-text-field
              label="ទម្ងន់សល់"
              variant="outlined"
              density="compact"
              class="text-error"
              hide-details
              readonly
              v-model="item.weightSpare"
          ></v-text-field>
        </v-col>
        <v-col>
          <v-text-field
              label="ទម្ងន់ផ្តល់ឲ្យជាង"
              variant="outlined"
              density="compact"
              class="font-weight-bold text-indigo"
              hide-details
              readonly
              v-model="item.weightJeweller"
          ></v-text-field>
        </v-col>
      </v-row>
    </v-card-text>
    <v-divider></v-divider>
    <v-card-actions>
      <v-btn
          variant="text"
          text="close"
          color="error"
          @click="()=>{
            emit('close')
          }"
      ></v-btn>
<!--      //hey-->
      <v-spacer></v-spacer>
      <v-btn
          variant="elevated"
          color="indigo"
          text="submit"
          :loading="loading"
          @click="onSubmit"
      ></v-btn>
    </v-card-actions>
  </v-card>
</template>
<style scoped>

</style>