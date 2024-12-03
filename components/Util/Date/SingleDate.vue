<script
	setup
	lang="ts"
>

defineProps<{
	title: string,
	icon: string
}>();
const emit = defineEmits<{
	(e: 'close', item: any | null): void
}>();
const selectedDate = ref()

</script>

<template>
	<v-card>
		<v-card-title class="text-body-2 font-weight-bold d-flex flex-row ga-2">
			<v-icon :icon/>
			<span>{{ title }}</span>
		</v-card-title>
		<v-divider/>
		<v-card-text class="pa-2">
			<v-date-picker
				hide-header
				v-model="selectedDate"
			></v-date-picker>
		
		</v-card-text>
		<v-divider/>
		<v-card-actions>
			<UtilBtnClose @close="emit('close', null) "/>
			<v-spacer/>
			<UtilBtnSubmit
				:disabled="!selectedDate"
				:text="$t('pick')"
				@submit="emit('close', selectedDate)"
			/>
		</v-card-actions>
	</v-card>
</template>

<style scoped>

</style>