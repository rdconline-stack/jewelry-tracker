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
const loading = ref(false);
const photos = ref([]);

const note = ref();
const onRemovePhoto = (event: string) => {
	photos.value.splice(photos.value.indexOf(event), 1)
}
const onUploaded = (event: string) => {
	photos.value.push(event);
}
const onSubmit = async () => {
	loading.value = true;
	const res = await useEntry().upsertStatement({
		id: prop.item.id,
		action: 'delete',
		photoUrls: photos.value.join(';'),
		note: note.value,
	})
	if (res) {
		emit('close', res)
	}
	loading.value = false
}
</script>

<template>
	<v-card
		rounded
		class="pa-2"
	>
		<v-card-title class="text-body-2 text-error pb-2 d-flex flex-row ga-2 align-center">
			<v-icon icon="mdi-delete-circle"/>
			<strong>{{ $t('areYouSure') + $t('delete') + item.statementNumber + ' ?' }}</strong>
		</v-card-title>
		<v-divider/>
		<v-card-text class="pa-2">
			<UtilUploadMulti
				:width="380"
				:no-select="true"
				@update:uploaded="onUploaded"
				@update:remove="onRemovePhoto"
			/>
			<v-sheet height="5"/>
			<v-textarea
				:label="$t('note')"
				hide-details
				v-model="note"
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