<script
	setup
	lang="ts"
>
const prop = withDefaults(defineProps<{
	src: string | null | undefined,
	width?: string | number,
	height?: string | number,
	initSize?: string | number,
	location?: string,
	border?: boolean,
	cover?: boolean,
}>(), {
	initSize: '',
	height: 100,
	width: 120,
	border: false,
	cover: false,
	location: 'center',
})
</script>

<template>
	<v-menu
		open-on-hover
		:location
	>
		<template #activator="{props}">
			<v-card
				v-bind="{...props}"
				rounded
				:border
				:width
				:height
			>
				<v-img
					v-if="src"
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
		<template #default>
			<v-card
				color="transparent"
				width="700"
				min-height="600"
			>
				<v-img
					v-if="src"
					rounded
					:height="600"
					:src="useImageUrl(src,'', '')"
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
	</v-menu>
</template>

<style scoped>

</style>