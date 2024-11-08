<script
	setup
	lang="ts"
>
const photoUrls = [
	'https://i.pinimg.com/564x/b4/ce/b8/b4ceb8168492b7fde31ddf2f8693ccc3.jpg',
	'https://i.pinimg.com/564x/62/1f/cb/621fcbc575f450c3b12d8760b6532a34.jpg',
	'https://i.pinimg.com/564x/64/fe/2e/64fe2e8b24b49e3610243b9f1f8f5c63.jpg',
	'https://i.pinimg.com/564x/ff/d1/d5/ffd1d5fc553f327d93a9d623fb4ae719.jpg'
]
</script>

<template>
	<v-sheet
		width="400"
		class="d-flex flex-row flex-wrap align-content-start align-start ga-1  pa-1"
	>
		<template v-for="src in photoUrls">
			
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