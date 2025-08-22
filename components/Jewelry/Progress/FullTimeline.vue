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
};
type StageStatus = 'completed' | 'processing' | 'coming';

const stages = computed(() => {
	const stagesState = useJewelry().stages();
	const mergedAsEntryWork = ['ASSEMBLY', 'SETTING', 'FINISHING']
	const filterStages = stagesState.filter(stage => !mergedAsEntryWork.includes(stage.value))
	console.log(filterStages)
	const currentStageIndex = stagesState.findIndex(
		stage => stage.value === prop.item.manufacturingStage
	);
	return filterStages.map((stage, index): any & { status: StageStatus } => {
		let status: StageStatus =
			index < currentStageIndex
				? 'completed'
				: index === currentStageIndex
					? 'processing'
					: 'coming';
		
		return {...stage, status};
	});
});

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
					color="primary"
					class="font-weight-bold"
					@click="emit('close')"
				>
				
				</v-btn>
			</template>
			<template #append>
				<v-btn
					size="small"
					icon="$reset"
					@click="fetchData()"
				/>
			</template>
		</v-toolbar>
		<div>
			<UtilLoading
				color="info"
				v-if="loading"
			/>
			<div
				v-if="!loading"
				class="pa-2 overflow-x-auto"
			>
				<v-timeline
					align="center"
					direction="horizontal"
					density="comfortable"
					line-thickness="1"
					fill-dot
				>
					<v-timeline-item
						v-for="(item, i) in stages"
						:key="i"
						dot-color="white"
					>
						<template #opposite>
							<v-chip
								class="ma-0"
								v-if="item.status=== 'processing'"
							>current
							</v-chip>
						</template>
						<template #icon>
							<v-avatar
								:color="item.status  === 'completed' ? 'transparent': item.status === 'processing' ?  item.color : 'white'"
								:icon="item.icon"
							/>
						</template>
						<v-card
							min-width="300"
							max-width="400"
							v-if="item.status === 'processing' || item.status === 'completed'"
						>
							<v-card-title :class="['text-body-2 text-center', `bg-${item.color}`]">
								{{ item.title }}
							</v-card-title>
							<v-card-text class="bg-white text-primary">
								{{ item }}
							</v-card-text>
						</v-card>
					</v-timeline-item>
				</v-timeline>
			</div>
			<div>{{ item.productionStep }}</div>
		</div>
		<div class="d-flex flex-column">
			<HelpJsonObj :obj="item"/>
		</div>
	</v-card>
</template>

<style scoped>

</style>