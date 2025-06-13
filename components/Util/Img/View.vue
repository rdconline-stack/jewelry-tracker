<script
	setup
	lang="ts"
>
const props = withDefaults(defineProps<{
	item?: any,
	src: string;
}>(), {})

const dialogImg = ref(false);
const fullImg = () => {
	dialogImg.value = true
}
</script>

<template>
	<slot :dialog="fullImg"/>
	<v-dialog
		v-model="dialogImg"
		width="auto"
	>
		<v-card min-width="850">
			
			<v-img
				:aspect-ratio="1"
				:src="useImageUrl(src, 0, 0)"
			>
				<template #default>
					<div
						class="pa-2 d-flex flex-column ga-2"
						v-if="item"
					>
						<h4>{{ item?.designCode || item?.jewelryCode }}</h4>
					</div>
				</template>
				<template v-slot:placeholder>
					<div class="d-flex align-center justify-center fill-height">
						<v-progress-circular
							color="grey-lighten-4"
							indeterminate
						></v-progress-circular>
					</div>
				</template>
			</v-img>
		</v-card>
	</v-dialog>
</template>

<style scoped>

</style>