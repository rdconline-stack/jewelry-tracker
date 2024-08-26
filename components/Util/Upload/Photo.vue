<script
	setup
	lang="ts"
>
import imageCompression from "browser-image-compression";

const prop = defineProps<{
	src: string;
	width: number;
	height: number;
}>();
const isSelecting = ref(false);
const filePicker = ref<any>(null);
const selectFile = ref<any>(null);
const uploadImage = ref<any>(null);
const uploading = ref(false);
const cropDialog = ref(false);
const cropImage = ref(null);
const blobURL = ref<any>();
const customRatio = ref<number>();
const photoUrl = ref<string>('')
const emit = defineEmits<{
	(e: 'uploaded', src: string): void;
}>();
const pick = () => {
	window.addEventListener("focus", () => {
		isSelecting.value = false;
	})
	if (filePicker.value) {
		filePicker.value.click();
	}
}
const onFileChanged = async (e: any) => {
	selectFile.value = e.target.files.item(0);
	blobURL.value = window.URL.createObjectURL(selectFile.value);
	const options = {
		maxSizeMB: 0.8,
		maxWidthOrHeight: 1920,
		useWebWorker: true,
	}
	uploadImage.value = await imageCompression(selectFile.value, options);
	cropDialog.value = true;
};
const doUpload = async () => {
	uploading.value = true;
	let wImg = uploadImage.value;
	
	const formData = new FormData();
	formData.append("file", wImg, "upload.png");
	const response = await useUploader().upload(formData);
	photoUrl.value = response
	emit('uploaded', photoUrl.value);
	uploading.value = false;
}
const cropChange = ($event: any) => {
	cropImage.value = $event;
}
const onCrop = () => {
	cropDialog.value = false;
	useImage().compress(cropImage.value, 1, 1, (compressed: any) => {
		uploadImage.value = compressed;
		doUpload();
	});
}
onMounted(() => {
	photoUrl.value = prop.src
})
</script>

<template>
	<v-card
		elevation="0"
	>
		<input
			ref="filePicker"
			class="d-none"
			type="file"
			name="file"
			accept="image/*"
			@change="onFileChanged"
		>
		<UtilImage
			:height
			:width
			:src="photoUrl"
			:dialog="true"
		>
		</UtilImage>
		<v-expand-transition>
			<slot
				:pick="pick"
				:loading="uploading"
			></slot>
		</v-expand-transition>
	</v-card>
	<v-dialog
		v-model="cropDialog"
		width="auto"
		persistent
	>
		<v-card
			width="500"
			min-height="400"
		>
			<v-card-text class="d-flex flex-column align-center">
				<v-card width="450">
					<UtilCropper
						:img="blobURL"
						:aspect-ratio="customRatio"
						@crop="cropChange"
					/>
				</v-card>
				<v-radio-group
					v-model="customRatio"
					inline
					hide-details
				>
					<v-radio
						label="n:n"
						:value="null"
					></v-radio>
					<v-radio
						label="1:1"
						:value="1"
					></v-radio>
					<v-radio
						label="4:3"
						:value="4/3"
					></v-radio>
					<v-radio
						label="ថតកាត"
						:value="3.5/4.5"
					></v-radio>
				</v-radio-group>
			</v-card-text>
			<v-card-actions>
				<v-btn
					color="error"
					variant="text"
					@click="cropDialog = false"
				>
					បោះបង់
				</v-btn>
				<v-spacer></v-spacer>
				<v-btn
					color="primary"
					variant="flat"
					@click="onCrop()"
				>
					កាត់
				</v-btn>
			</v-card-actions>
		</v-card>
	</v-dialog>
</template>

<style scoped>

</style>