<script
	setup
	lang="ts"
>
const prop = defineProps<{
	item: any
}>();
const emit = defineEmits<{
	(e: 'close'): void;
}>()
const items = [
	{
		color: 'red-lighten-2',
		icon: 'mdi-star',
	},
	{
		color: 'purple-lighten-2',
		icon: 'mdi-book-variant',
	},
	{
		color: 'green-lighten-1',
		icon: 'mdi-airballoon',
	},
	{
		color: 'indigo-lighten-2',
		icon: 'mdi-layers-triple',
	},
];

const loading = ref(false);
const cast = ref([]);
const complements = ref([]);
const entries = ref([]);
const timeline = ref([])

const fetchData = async () => {
	loading.value = true;
	try {
		const {
			cast: castResponse,
			complements: complementsResponse,
			entries: entriesResponse,
			timeline: timelineResponse,
		} = await useJewelry().historyById(prop.item.id);
		if (castResponse) cast.value = castResponse;
		if (complementsResponse) complements.value = complementsResponse;
		if (entriesResponse) entries.value = entriesResponse;
		if (timelineResponse) timeline.value = timelineResponse;
	} catch (e) {
		console.error(e);
	} finally {
		loading.value = false;
	}
}
onMounted(() => {
	fetchData();
})

</script>

<template>
	<v-card>
		<v-toolbar density="compact">
			<template #prepend>
				<v-btn
					prepend-icon="$close"
					variant="tonal"
					rounded
					text="close"
					@click="emit('close')"
				>
				
				</v-btn>
			</template>
		</v-toolbar>
		<div>{{ cast.length }}</div>
		<div>{{ complements }}</div>
		<div>{{ entries.length }}</div>
		<div class="pa-2">
			<v-timeline
				direction="horizontal"
				align="start"
				density="comfortable"
			>
				<v-timeline-item
					v-for="(item, i) in items"
					:key="i"
					:dot-color="item.color"
					:icon="item.icon"
					fill-dot
				>
					<template #opposite>
						hello
					</template>
					<v-card>
						<v-card-title :class="['text-h6', `bg-${item.color}`]">
							Lorem Ipsum Dolor
						</v-card-title>
						<v-card-text class="bg-white text--primary">
							<p>Lorem ipsum dolor sit amet, no nam oblique veritus. Commune scaevola imperdiet nec
								ut, sed euismod convenire principes at. Est et nobis iisque percipit, an vim zril
								disputando voluptatibus, vix an salutandi sententiae.</p>
							<v-btn
								:color="item.color"
								variant="outlined"
							>
								Button
							</v-btn>
						</v-card-text>
					</v-card>
				</v-timeline-item>
			</v-timeline>
		
		</div>
	</v-card>
</template>

<style scoped>

</style>