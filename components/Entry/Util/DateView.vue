<script
	setup
	lang="ts"
>
const dateState = defineModel('state');
const typeToViews = ref<any>([
	{
		title: 'បង្កើត',
		value: 'createdAt'
	},
	{
		title: 'ទទួលគ្រប់',
		value: 'closableAt'
	},
	{
		title: 'ត្រួតពិនិត្យរួច',
		value: 'closedAt'
	}
])
</script>

<template>
	<v-select
		class="text-caption"
		:items="typeToViews"
		color="indigo"
		density="compact"
		hide-details
		variant="outlined"
		v-model="dateState"
	>
		<template #selection="{item}">
			<b class="text-body-2 font-weight-bold">{{ item.title }}</b>
		</template>
	</v-select>
</template>

<style scoped>

</style>