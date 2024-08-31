<script
	setup
	lang="ts"
>
const statuses = ref<any[]>([
	{
		title: 'កំពុងដំណើរការ',
		value: 'in_progress',
		icon: 'mdi-account-hard-hat'
	},
	{
		title: 'បង្កក់',
		value: 'frozen',
		icon: 'mdi-pause-octagon-outline'
	},
	{
		title: 'ទទួលគ្រប់ចំនួន',
		value: 'closable',
		icon: 'mdi-check-circle-outline'
	},
	{
		title: 'លុប',
		value: 'deleted',
		icon: 'mdi-delete-variant'
	},
	{
		title: 'ត្រួតពិនិត្យរួច',
		value: 'closed',
		icon: 'mdi-archive-check'
	}
]);
const status = defineModel<string>('status');
</script>

<template>
	<v-select
		:label="$t('status')"
		:items="statuses"
		variant="outlined"
		density="comfortable"
		v-model="status"
		hide-details
	>
		<template #selection="{item}">
			<v-icon :icon="item.raw.icon"/>
			<div class="text-body-2 font-weight-bold pl-2">
				{{ item.raw.title }}
			</div>
		</template>
		<template #item="{item, props}">
			<v-list-item
				v-bind="props"
				class="border-b"
			>
				<template #append>
					<v-icon :icon="item.raw.icon"/>
				</template>
			</v-list-item>
		</template>
	</v-select>
</template>

<style scoped>

</style>