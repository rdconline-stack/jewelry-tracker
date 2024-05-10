<script setup lang="ts">
const route = useRoute();
const id = route.params.id;
const routeToSubRoute = () => {
  navigateTo({
	  path:`/test/${id}/detail`,
  }, {
	  redirectCode: 500
  })
}
</script>

<template>
	<div>
		Page {{ route.params.id }}: {{ route.query.news}}
		<v-btn @click="routeToSubRoute">
			Route
		</v-btn>
		<v-sheet width="300" height="150" border>
			<NuxtPage></NuxtPage>
		</v-sheet>
	</div>
</template>

<style scoped>

</style>