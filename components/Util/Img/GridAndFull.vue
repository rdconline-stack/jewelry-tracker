<script
	setup
	lang="ts"
>
const viewState = ref<'grid' | 'carousel'>('grid');

const selectedIndex = ref<number>(2);
const images = computed(() => {
	return [
		'https://i.pinimg.com/736x/b8/19/14/b8191448d07759f862b8a6592fa25113.jpg',
		'https://i.pinimg.com/736x/87/39/6a/87396af0629fda5e2c8f951bccbe9bce.jpg',
		'https://i.pinimg.com/736x/c3/a9/37/c3a937bb2845d80953dcc19098a8167b.jpg',
		'https://i.pinimg.com/736x/8f/2f/f1/8f2ff12a85d3626f75179aefbece68e6.jpg',
	];
})
const fullImage = (index: number) => {
	selectedIndex.value = index;
	viewState.value = 'carousel';
}

</script>

<template>
	<v-sheet
		max-width="1655"
		max-height="800"
		class="d-flex flex-wrap "
	>
		<template v-if="viewState == 'grid'">
			<v-card
				width="540"
				height="400"
				v-for="(image, index) in images"
				class="pa-1 cursor-pointer"
				@click="fullImage(index)"
			>
				<v-img :src="image"/>
			</v-card>
		</template>
		<template v-if="viewState == 'carousel'">
			<v-sheet
				min-width="1655"
			>
				<v-carousel
					height="800"
					hide-delimiters
					progress="primary"
					v-model="selectedIndex"
				>
					<v-carousel-item
						v-for="(image, index) in images"
						:src="image"
						:value="index"
					>
						<template #default>
							<div
								class="pa-2"
								@click="viewState = 'grid'"
							>
								<v-btn
									icon="$exit"
									variant="tonal"
								/>
							</div>
						</template>
					
					</v-carousel-item>
				</v-carousel>
			</v-sheet>
		</template>
	</v-sheet>
</template>

<style scoped>

</style>