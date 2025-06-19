<script
	setup
	lang="ts"
>
interface ImgDetail {
	type: string;
	src: string;
}

defineProps({
	images: Array<ImgDetail>,
})

const viewState = ref<'grid' | 'carousel'>('grid');

const selectedIndex = ref<number>();
const fullImage = (index: number) => {
	selectedIndex.value = index;
	viewState.value = 'carousel';
}

const icons = ref([
	{
		value: 'avatar',
		icon: 'mdi-image-filter-hdr',
		color: 'primary',
	},
	{
		value: 'sample',
		icon: 'mdi-image-sync',
		color: 'success',
	},
	{
		value: 'design',
		icon: 'mdi-pencil',
		color: 'accent',
	}
]);
const iconByValue = (type: string) => {
	return icons.value.find((icon: any) => icon.value === type);
}

</script>

<template>
	<v-sheet
		width="1670"
		max-height="815"
		min-height="815"
		class="d-flex flex-row flex-wrap align-baseline  overflow-y-auto ga-1 pa-1"
		v-if="viewState == 'grid'"
	>
		<v-card
			width="540"
			height="400"
			v-for="(image, index) in images"
			@click="fullImage(index)"
		>
			<v-img
				height="400"
				class="pa-1 cursor-pointer"
				:cover="false"
				:src="useImageUrl(image.src, 400, 400)"
			>
				<v-chip
					label
					size="small"
					:color="iconByValue(image.type)?.color"
					:append-icon="iconByValue(image.type)?.icon"
				>{{ $t(image.type) }}
				</v-chip>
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
	</v-sheet>
	<v-sheet
		v-if="viewState == 'carousel'"
		min-width="1670"
	>
		<v-carousel
			height="815"
			hide-delimiters
			progress="primary"
			v-model="selectedIndex"
		>
			<v-carousel-item
				v-for="(image, index) in images"
				:src="useImageUrl(image.src, 0,0)"
				:value="index"
			>
				<template #placeholder>
					<div class="d-flex align-center justify-center fill-height">
						<v-progress-circular
							color="grey-lighten-4"
							indeterminate
						></v-progress-circular>
					</div>
				</template>
				<template #default>
					<div
						class="pa-2 d-flex flex-row justify-space-between ga-2"
					>
						<v-btn
							icon="$exit"
							variant="tonal"
							@click="viewState = 'grid'"
						/>
						<div>
							<v-chip
								label
								variant="flat"
								:color="iconByValue(image.type)?.color"
								:append-icon="iconByValue(image.type)?.icon"
							>{{ $t(image.type) }}
							</v-chip>
						</div>
					</div>
				</template>
			</v-carousel-item>
		</v-carousel>
	</v-sheet>
</template>

<style scoped>

</style>