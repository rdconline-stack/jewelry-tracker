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
	id: null,
	photoUrls: null,
	description: null,
});
const loading = ref(false);
const onSubmit = async () => {
	loading.value = true
	const response = await useJewelry().cancel(submitData.value);
	if (response) {
		emit('close', submitData);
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
	<v-card width="800">
		<v-form
			v-model="form"
			@submit.prevent="onSubmit"
		>
			<v-card-title class="d-flex align-center ga-3 text-body-2 font-weight-bold text-indigo">
				<v-icon >mdi-tag-plus-outline</v-icon >
				<span >{{ $t('cancelJewelry') }}</span >
			</v-card-title >
			<v-divider ></v-divider >
			<v-card-text class="pa-1 d-flex flex-row justify-center">
				<v-sheet
					width="250"
					class="text-center d-flex flex-column align-center ga-3 justify-center"
				>
					<h4 >{{ $t('photo') }}</h4 >
					<UtilViewUpload
						:width="200"
						:height="200"
						:crop="true"
						watermarkText=" "
						@uploaded="args => {
                             submitData.photoUrls = args
                        }"
					/>
				</v-sheet >
				<v-textarea
					rows="2"
					:label="$t('remark')"
					variant="outlined"
					hide-details
					v-model="submitData.description"
				></v-textarea >
			</v-card-text >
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