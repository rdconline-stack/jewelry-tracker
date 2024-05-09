<script setup lang="ts">

definePageMeta({
	middleware: "protected"
});
const route = useRoute()
const accountMap:any = {};
const listAccount = await useMaterial().listHolder();
const items = computed(() => {
	if (route.params.holder) {
		listAccount.value.map(m => {
			accountMap[m.id] = m;
		})
		const id = ref<number>();
		id.value = parseInt(<string>route.params.holder) ;
		return [
			{
				title: $t('accounts'),
				to: '/material/accounts',
			},
			{
				title: `${accountMap[id.value].firstname}  ${accountMap[id.value].lastname}`,
				to: `holder-${route.params.holder}`,
			},
		]
	} else {
		return [
			{
				title: $t('accounts'),
				to: '/material/accounts',
			},
		]
	}
})



</script>

<template>
	<v-breadcrumbs
		class="text-capitalize"
		:items="items"
	></v-breadcrumbs>
	<v-divider></v-divider>
	<NuxtPage/>

</template>

<style scoped>

</style>