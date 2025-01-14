<script
	setup
	lang="ts"
>
const emit = defineEmits(['close']);
const props = defineProps<{
	edit?: any
}>();
const form = ref<boolean>();
const submitData = ref<any>({
	code: null,
	photoUrls: null,
	note: null,
});
const loading = ref(false);
const onSubmit = async () => {
	loading.value = true
	const data = {
		jewelryCode: submitData.value.code,
		photoUrls: submitData.value.photoUrls,
		note: submitData.value.note
	}
	const response = await useJewelry().cancel(data);
	if (response) {
		emit('close', data);
	}
	loading.value = false
}
onMounted(() => {
	if (props.edit && props.edit.id) {
		submitData.value = {
			...submitData.value,
			...props.edit
		}
	}
})

</script>

<template>
	<v-card>
		<v-form
			v-model="form"
			@submit.prevent="onSubmit"
		>
			<v-card-title class="d-flex align-center ga-3 text-body-2 font-weight-bold text-error">
				<v-icon>mdi-close-circle</v-icon>
				<span>{{ $t('delete') + $t('complement') }}</span>
			</v-card-title>
			<v-divider></v-divider>
			<v-sheet class="pa-1 d-flex flex-column ga-3 align-center">
				<v-alert
					density="compact"
					border="end"
					type="warning"
					variant="tonal"
					prominent
					width="320"
				>
					<template #title>
						<strong class="text-body-1 font-weight-bold">{{ $t('note') }}</strong>
					</template>
					<span class="text-body-2">ស្តុកទម្ងន់គ្រឿងខ្វះនេះនឹងត្រូវលុបចេញ!</span>
				</v-alert>
				<UtilViewUpload
					:width="250"
					:height="200"
					:crop="true"
					watermarkText=" "
					@uploaded="args => {
                             submitData.photoUrls = args
                      }"
				/>
				<v-textarea
					active
					placeholder="មូលហេតុខូច"
					width="320"
					rows="2"
					:label="$t('remark')"
					v-model="submitData.note"
					:rules="[
						(v: any) =>  !!v || $t('needToFill')
					]"
				></v-textarea>
			</v-sheet>
			<v-divider></v-divider>
			<v-card-actions>
				<UtilBtnClose @close="emit('close')"/>
				<v-spacer></v-spacer>
				<v-btn
					variant="elevated"
					elevation="5"
					color="success"
					append-icon="mdi-arrow-down"
					:text="$t('submit')"
					:loading="loading"
					:disabled="!form || loading"
					type="submit"
				></v-btn>
			</v-card-actions>
		</v-form>
	</v-card>

</template>

<style scoped>

</style>