<script
	setup
	lang="ts"
>

withDefaults(defineProps<
	{
		width?: number,
		height?: number,
		initView?: string,
		crop?: boolean,
		watermarkText?: string,
		avatarCrop?: boolean,
	}>(), {
	width: 200,
	height: 150,
	crop: true,
	avatarCrop: false,
})
const emit = defineEmits(['uploaded']);
const previewImg = ref('');
const uploadedName = ref('');
const onPreview = (img: string) => {
	previewImg.value = img;
};
const onUploaded = (imgUrl: string) => {
	uploadedName.value = imgUrl;
	emit('uploaded', imgUrl);
};
</script>

<template>

	<v-hover v-slot="{ isHovering, props }">
		<v-card
			v-bind="props"
			:width="<number>width"
			:height="<number>height"
			elevation="0"
			border
			:color="uploadedName ? 'success': 'primary'"
			:class="{ 'on-hover': isHovering }"
			variant="outlined"
		>
			<v-img :src="previewImg || initView || '/no_image.svg'">
				<v-expand-transition :class="isHovering ? '' : 'd-none'">
					<v-sheet
						:width="width || 200"
						:height="height || 150"
						color="transparent"
						class="d-flex justify-center align-center"
					>
						<UtilUpload
							:init-url="initView"
							:hide-button="!isHovering && !initView"
							:watermarkText="watermarkText"
							@preview="onPreview($event)"
							@uploaded="onUploaded($event)"
							:crop="crop"
							:avatar-crop="avatarCrop"
						/>
					</v-sheet>
				</v-expand-transition>
				<template #placeholder>
					<div class="d-flex align-center justify-center fill-height">
						<v-progress-circular
							color="grey-lighten-4"
							indeterminate
						></v-progress-circular>
					</div>
				</template>
			</v-img>
		</v-card>
	</v-hover>
</template>

<style scoped>

</style>
