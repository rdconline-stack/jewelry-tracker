<script
	setup
	lang="ts"
>
const prop = withDefaults(defineProps<{
	src: string,
	width?: string | number,
	height?: string | number,
	initSize?: string | number,
	border?: boolean,
	cover?: boolean,
}>(), {
	initSize: '',
	height: 100,
	width: 120,
	border: false,
	cover: false,
})
</script>

<template>
	<v-card
		:border
		rounded
		:width
		:height
	>
		<v-img
			rounded
			:cover
			:height
			:src="useImageUrl(src,initSize, initSize)"
			:lazy-src="useImageUrl(src, 20,20)"
		>
			<template v-slot:placeholder>
				<div class="d-flex align-center justify-center fill-height">
					<v-progress-circular
						color="grey-lighten-4"
						indeterminate
						width="2"
						size="50"
					>
						<v-icon icon="mdi-download-circle-outline"/>
					</v-progress-circular>
				</div>
			</template>
		</v-img>
	</v-card>
</template>

<style scoped>

</style>