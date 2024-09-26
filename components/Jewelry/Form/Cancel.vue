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

</script >

<template >
	<v-card width="400">
		<v-form
			v-model="form"
			@submit.prevent="onSubmit"
		>
			<v-card-title class="d-flex align-center ga-3 text-body-2 font-weight-bold text-indigo">
				<v-icon >mdi-tag-plus-outline</v-icon >
				<span >{{ $t('cancelJewelry') }}</span >
			</v-card-title >
			<v-divider ></v-divider >
			<v-sheet class="pa-1 d-flex flex-column ga-5 align-center">
				<v-sheet
					class="text-center d-flex flex-column align-center ga-3 justify-center"
				>
					<h4 >{{ $t('photo') }}</h4 >
					<UtilViewUpload
						:width="300"
						:height="250"
						:crop="true"
						watermarkText=" "
						@uploaded="args => {
                             submitData.photoUrls = args
                        }"
					/>
				</v-sheet >
				<v-sheet width="300">
					<v-textarea
						rows="3"
						:label="$t('remark')"
						variant="outlined"
						hide-details
						v-model="submitData.note"
					></v-textarea >
				</v-sheet >
			</v-sheet >
			<v-divider ></v-divider >
			<v-card-actions >
				<UtilBtnClose @close="emit('close')"/>
				<v-spacer ></v-spacer >
				<v-btn
					variant="elevated"
					elevation="5"
					color="success"
					:text="$t('submit')"
					append-icon="mdi-arrow-down"
					:loading="loading"
					type="submit"
				></v-btn >
			</v-card-actions >
		</v-form >
	</v-card >

</template >

<style scoped>

</style >