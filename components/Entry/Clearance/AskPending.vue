<script
	setup
	lang="ts"
>

const emit = defineEmits<{
	(e: 'close'): void
}>();
const loading = ref(false);
const photos = defineModel('photos', {
	default: []
});
const note = defineModel('note');
const onRemovePhoto = (event: string) => {
	photos.value.splice(photos.value.indexOf(event), 1)
}
const onUploaded = (event: string) => {
	photos.value.push(event);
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
		<v-card-text class="pa-2">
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
			<UtilBtnClose @close="emit('close')"/>
			<v-spacer/>
			<slot></slot>
		</v-card-actions>
	</v-card>
</template>

<style scoped>

</style>