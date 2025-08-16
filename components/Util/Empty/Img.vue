<script
	setup
	lang="ts"
>
const src = '/png/upload-multi.png'
</script>

<template>
	<v-empty-state
		min-height='200'
		class="ma-auto"
	>
		<template #media>
			<v-img
				height="100"
				:src
			/>
		</template>
	</v-empty-state>
</template>

<style scoped>

</style>