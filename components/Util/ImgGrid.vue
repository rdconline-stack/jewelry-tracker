<script
	setup
	lang="ts"
>
const prop = withDefaults(defineProps<{
	photoUrls: string,
	widthContain?: number,
	heightContain?: number,
	widthImg?: number,
	heightImg?: number,
}>(), {
	widthContain: 400,
	heightContain: 200,
	heightImg: 100,
	widthImg: 125
});

const viewPhotos = computed(() => prop.photoUrls.split(';'))
</script>

<template>
	<v-sheet
		:width="widthContain"
		:min-height="heightContain"
		class="d-flex flex-row flex-wrap align-content-start align-start ga-1  pa-1"
	>
		<template v-for="src in viewPhotos">
			<UtilImage
				:height="heightImg"
				:width="widthImg"
				:src="src"
				:dialog="true"
			/>
		</template>
	
	</v-sheet>
</template>

<style scoped>

</style>