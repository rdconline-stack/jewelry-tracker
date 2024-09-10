<script
	setup
	lang="ts"
>
import imageCompression from 'browser-image-compression';

const prop = withDefaults(defineProps<{
	initUrls: string;
}>(), {});

const filePicker = ref<any>();
const isSelecting = ref(false);
const uploadingImages = ref<any[]>([]);

const previewUrls = computed(() => prop.initUrls.split(';'));


const onRemove = (i: number) => {
	uploadingImages.value.splice(i, 1)
};
const handleFileImport = () => {
	window.addEventListener("focus", () => {
		isSelecting.value = false;
	})
	if (filePicker.value) {
		filePicker.value.click();
	}
};


const onFileChanged = async (e: any) => {
	const options = {
		maxSizeMB: 0.8,
		maxWidthOrHeight: 1920,
		useWebWorker: true,
	}
	const files = e.target.files;
	const fileArray = Array.from(files);
	const images = await Promise.all(fileArray.map(async (file) => {
		try {
			const compressedFile = await imageCompression(file, options);
			const blobURL = window.URL.createObjectURL(compressedFile);
			const img = {
				preview: blobURL,
				uploadingValue: 0,
				uploading: false,
				uploadedUrl: null,
				formData: null
			};
			// const uploadFile = await useWatermark().withText(compressedFile, '');
			const formData = new FormData();
			formData.append("file", compressedFile, file.name);
			
			img.formData = formData;
			return img;
		} catch (error) {
			console.log(error);
		}
	}));
	uploadingImages.value.push(
		...images
	);
	uploadImageAsMulti(uploadingImages.value);
};
const uploadImageAsMulti = (images: any[]) => {
	images.forEach(img => {
		if (!img.uploadedUrl) {
			img.uploading = true;
			useUploader()
				.upload(img.formData)
				.then(url => {
					img.uploadedUrl = url;
					img.uploadingValue = 100;
					img.uploading = false;
				});
		}
	});
}
onMounted(() => {
	previewUrls.value.forEach(e => {
		uploadingImages.value.push({
			uploadingValue: 100,
			uploading: false,
			preview: e,
			formData: {}
		})
	})
})

</script>

<template>
	
	<slot
		:pick="handleFileImport"
		:views="previewUrls"
	/>
	<input
		ref="filePicker"
		class="d-none"
		type="file"
		name="files"
		accept="image/*"
		multiple
		@change="onFileChanged"
	>

</template>

<style scoped>

</style>