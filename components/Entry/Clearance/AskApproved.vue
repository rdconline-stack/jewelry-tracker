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
const photos = ref([])
const note = ref()
const loading = ref(false);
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
		action: 'approve',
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
		<v-card-title class="text-body-2 pb-2 d-flex flex-row ga-2 align-center">
			<v-icon icon="mdi-check-decagram"/>
			<strong>{{ $t('checkBeforeClose') + $t('entry') }}</strong>
		</v-card-title>
		<v-divider/>
		<v-card-text class="pa-1 pt-3">
			<div class="text-body-2"><b>បញ្ជាក់</b>៖ បញ្ជីនៅក្នុង {{ item.entryNumber }} នឹងត្រូវបិទបញ្ចប់!</div>
			
			<v-sheet height="10"></v-sheet>
			<UtilUploadMulti
				:width="380"
				:no-select="true"
				@update:uploaded="onUploaded"
				@update:remove="onRemovePhoto"
			/>
			<v-sheet height="10"></v-sheet>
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
				:loading
				@submit="onSubmit"
			/>
		</v-card-actions>
	</v-card>
</template>

<style scoped>

</style>