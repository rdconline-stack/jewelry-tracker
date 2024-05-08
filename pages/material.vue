<script setup lang="ts">

definePageMeta({
	middleware: "protected"
});
const route = useRoute()

const items = computed(()=>{
	if(route.params.holder){
		return [
			{
				title: 'accounts',
				to: 'accounts',
			},
			{
				title: `${route.params.holder}`,
				to: `holder-${route.params.holder}`,
			},
		]
	}
	else{
		return [
			{
				title: 'accounts',
				to: 'accounts',
			},
		]
	}
})
onMounted(()=>{
	console.log('route', route)
})

</script>

<template>
	<v-breadcrumbs class="text-capitalize" active-color="color" :items="items"></v-breadcrumbs>
	<v-divider></v-divider>
	<NuxtPage />
	
</template>

<style scoped>

</style>