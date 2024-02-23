<script setup lang="ts">
interface Props {
  item: any
}
const props = defineProps<Props>();
const categoryMap = await useEntryCategoryMap();
const userMap = await useUser();
</script>

<template>
  <v-row dense align="center" class="ma-0 h-100">
    <v-col class="pa-3">
      <div class="pb-2">កូដ៖ <b>{{item.entryNumber}}</b></div>

      <div class="pb-1">ប្រភេទ៖
        <v-chip
            :text="categoryMap[item.categoryId].title"
            :prepend-icon="categoryMap[item.categoryId].icon"
            :color="categoryMap[item.categoryId].color"
        ></v-chip>
      </div>
      <div v-if="item.isMaterialStrict">ទឹក៖
          <UtilMaterialView
              :code="item.materialCode"
              :level="item.netLevel"
          />
      </div>
      <div class="d-flex flex-row align-center">
        អ្នកបង្កើត៖
        &nbsp;
        <UtilUser
            :first-name="userMap[item.createdBy].firstName"
            :last-name="userMap[item.createdBy].lastName"
            :avatar-url="userMap[item.createdBy].avatarUrl"
        />
      </div>
      <div class="d-flex flex-row align-center pt-1">
        ជាង៖ &nbsp;&nbsp; &nbsp; &nbsp;&nbsp; &nbsp;&nbsp; &nbsp;
        <UtilUser
            :first-name="userMap[item.jewellerId].firstName"
            :last-name="userMap[item.jewellerId].lastName"
            :avatar-url="userMap[item.jewellerId].avatarUrl"
        />
      </div>
    </v-col>
    <v-divider vertical></v-divider>
    <v-col cols="3" class="pa-4">
      <div class="font-weight-bold text-decoration-underline text-center pb-3">ទម្ងន់សរុប៖</div>
      <div class="text-center font-weight-bold d-flex flex-row justify-space-between pb-3">
        <div>ទម្ងន់ដើម៖</div>
        <v-chip
            variant="tonal"
            color="indigo"
            class="font-weight-bold"
            label
        >{{ item.weightInit}}</v-chip>
      </div>
       <div class="text-center font-weight-bold d-flex flex-row justify-space-between pb-3">
        <div>ទម្ងន់គ្រឿងសល់៖</div>
        <v-chip
            variant="tonal"
            label
            color="error"
        >{{ item.weightSpare}}</v-chip>
      </div>
      <div class="text-center font-weight-bold d-flex flex-row justify-space-between pb-3">
        <div>ឲ្យជាង៖</div>
        <v-chip
            variant="tonal"
            label
            color="indigo"
        >{{ item.weightJeweller}}</v-chip>
      </div>
      <div class="text-center font-weight-bold d-flex flex-row justify-space-between pb-3">
        <div>ទទួលពីជាង៖</div>
        <v-chip
            variant="tonal"
            label
            color="indigo"
        >{{ item.weightUpdate}}</v-chip>
      </div>
    </v-col>
    <v-divider vertical></v-divider>
    <v-col align-self="center" align="center">
      <UtilUploadSingleImage
          :width="200"
          :height="180"
      />
    </v-col>
  </v-row>
</template>

<style scoped>

</style>