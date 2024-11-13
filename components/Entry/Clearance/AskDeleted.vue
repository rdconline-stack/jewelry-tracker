<script
	setup
	lang="ts"
>
const prop = defineProps<{
	item: any
}>();
const emit = defineEmits<{
	(e: 'close', res: any | null): void
}>();
const loading = ref(false)
const onSubmit = () => {
	loading.value = true;
	setTimeout(() => {
		loading.value = false
		emit('close', 'hi')
	}, 1200)
}
</script>

<template>
	<v-card
		rounded
		class="pa-2"
	>
		<v-card-title class="text-body-2 text-error pb-2 d-flex flex-row ga-2 align-center">
			<v-icon icon="mdi-delete-circle"/>
			<strong>{{ $t('areYouSure') + $t('delete') + $t('entry') + ' ?' }}</strong>
		</v-card-title>
		<v-divider/>
		<v-card-text class="pa-2">
			<v-textarea
				:label="$t('note')"
				hide-details
			/>
		</v-card-text>
		<v-divider/>
		<v-card-actions class="pt-2">
			<UtilBtnClose @close="emit('close', null)"/>
			<v-spacer/>
			<UtilBtnSubmit
				color="error"
				:text="$t('delete')"
				:loading
				@submit="onSubmit"
			/>
		</v-card-actions>
	</v-card>
</template>

<style scoped>

</style>