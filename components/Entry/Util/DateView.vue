<script
	setup
	lang="ts"
>
const dateState = defineModel('state', {
	default: 'created'
});
const typeToViews = ref<any[]>([
	{
		title: 'បង្កើត',
		value: 'created',
		icon: '$create'
	},
	{
		title: 'ទទួលគ្រប់',
		value: 'closableUpdated',
		icon: '$closable'
	},
	{
		title: 'ចុងក្រោយ',
		value: 'updated',
		icon: '$update'
	}
])
</script>

<template>
	<v-select
		icon-color="primary"
		variant="solo-filled"
		width="160"
		:items="typeToViews"
		hide-details
		v-model="dateState"
	>
		<template #selection="{item}">
			<b class="text-body-2 font-weight-bold"> {{ item.title }}</b>
		</template>
		<template #item="{item, props}">
			<v-list-item
				v-bind="props"
				:append-icon="item.raw.icon"
			></v-list-item>
		</template>
	</v-select>
</template>

<style scoped>

</style>