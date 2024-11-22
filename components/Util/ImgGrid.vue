<script
	setup
	lang="ts"
>
const prop = defineProps<{ photoUrls: string }>();

const viewPhotos = computed(() => prop.photoUrls.split(';'))
</script>

<template>
	<v-sheet
		width="400"
		class="d-flex flex-row flex-wrap align-content-start align-start ga-1  pa-1"
	>
		<template v-for="src in viewPhotos">
			
			<UtilImage
				:height="100"
				:width="125"
				:src="src"
				:dialog="true"
			/>
		</template>
	
	</v-sheet>
</template>

<style scoped>

</style>