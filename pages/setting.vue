<template>
	<div class="d-flex ga-5 pa-3">
		<v-sheet
			class="d-flex flex-column"
			width="200"
		>
			<v-btn
				variant="text"
				v-for="m in routes"
				class="justify-start"
				:prepend-icon="m.icon"
				:text="m.title"
				:to="m.link"
			></v-btn>&nbsp;
		</v-sheet>
		<v-sheet
			:height="$vuetify.display.height- 75"
			border
			min-width="300"
			class="flex-grow-1 flex-shrink-0 overflow-auto"
		>
			<NuxtPage/>
		</v-sheet>
	</div>
</template>

<script setup>
const routes = ref([
	{
		title: $t('entryCategory'),
		icon: 'mdi-note-text-outline',
		link: '/setting/entry-category'
	},
	{
		title: $t('materialCategory'),
		icon: 'mdi-shape',
		link: '/setting/material-category'
	},
	{
		title: $t('stoneSizeChart'),
		icon: 'mdi-diamond',
		link: '/setting/stone-size-chart'
	},
	{
		title: $t('estimateWax'),
		icon: 'mdi-water-sync',
		link: '/setting/estimate-wax'
	},
	{
		title: $t('categoriesJW'),
		icon: 'mdi-order-bool-descending',
		link: '/setting/jw-category'
	},
]);
</script>

<style scoped>

</style>