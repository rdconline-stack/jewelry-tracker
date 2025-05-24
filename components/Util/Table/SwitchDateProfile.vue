<script
	setup
	lang="ts"
>
type stateType = {
	title: string,
	icon: string,
	key: string,
}
const addOns = defineModel<stateType[]>('adds', {
	default: []
})
const state = defineModel('value', {
	default: 'created',
	required: true
});
const defaults = ref<stateType[]>([
	{
		title: $t('create'),
		key: 'created',
		icon: 'mdi-arrow-right-bottom'
	},
	{
		title: $t('update'),
		key: 'updated',
		icon: 'mdi-history'
	}
]);
const arrays = computed(() => defaults.value.concat(addOns.value));
</script>

<template>
	<v-btn-toggle
		v-if="arrays.length <= 2"
		border
		divided
		color="indigo"
		v-model="state"
	>
		<v-btn
			v-for="ar in arrays"
			:text="ar.title"
			:append-icon="ar.icon"
			:value="ar.key"
		/>
	</v-btn-toggle>
	<v-select
		width="170"
		v-else
		hide-details
		item-value="key"
		:items="arrays"
		v-model="state"
	>
		<template #item.selection="{item}">
			<v-list-item
				:append-icon="item.icon"
				:item="item.title"
			></v-list-item>
		</template>
		<template #item="{item, props}">
			<v-list-item
				v-bind="props"
				:append-icon="item.raw.icon"
				:item="item.raw.title"
			></v-list-item>
		</template>
	</v-select>
</template>

<style scoped>

</style>