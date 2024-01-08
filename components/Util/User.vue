<script setup lang="ts">
const props = defineProps(['user'])
const userMap = useUser();

</script>

<template>
<v-card variant="tonal">
  {{userMap[user]?.firstname}}
  {{user}}
<!--  <v-avatar-->
<!--      size="36px"-->
<!--  >-->
<!--    <v-img-->

<!--        alt="Avatar"-->
<!--        :src="userMap[user].avatar_url"-->
<!--    ></v-img>-->
<!--&lt;!&ndash;    <v-icon&ndash;&gt;-->
<!--&lt;!&ndash;        v-else&ndash;&gt;-->
<!--&lt;!&ndash;        color="indigo"&ndash;&gt;-->
<!--&lt;!&ndash;        icon="mdi-account"&ndash;&gt;-->
<!--&lt;!&ndash;    ></v-icon>&ndash;&gt;-->
<!--  </v-avatar>-->
<!--  <span>{{userMap[user].firstname  + userMap[user].lastname}}</span>-->
</v-card>
</template>

<style scoped>

</style>