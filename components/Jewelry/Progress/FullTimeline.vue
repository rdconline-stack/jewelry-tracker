<script
	setup
	lang="ts"
>

type StageStatus = 'completed' | 'processing' | 'coming';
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

const stages = computed(() => {
	const stagesState = useJewelry().stages();
	const mergedAsEntryWork = ['ASSEMBLY', 'SETTING', 'FINISHING'];
	const filterStages = stagesState.filter(stage => !mergedAsEntryWork.includes(stage.value));
	const newArray = [
		...filterStages.slice(0, 4),
		{
			index: 5,
			title: "entryStage",
			icon: "mdi-account-wrench",
			value: "ENTRY",
			color: "light-blue-darken-1",
			description: "គិតពិគ្រឿងស្ថីតតម្លើងជ័រ ចាក់រួច កាត់",
			status: "completed"
		},
		...filterStages.slice(4)
	];
	const currentStageIndex = newArray.findIndex(stage => {
		const isMergedStage = ['ASSEMBLY', 'SETTING', 'FINISHING'].includes(prop.item.manufacturingStage);
		return isMergedStage
			? stage.value === 'ENTRY'
			: stage.value === prop.item.manufacturingStage;
	});
	
	console.log(currentStageIndex)
	return newArray.map((stage, index): any & { status: StageStatus } => {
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
			<v-sheet
				v-if="!loading"
				:height="$vuetify.display.height -50"
				class="pa-2 overflow-y-auto"
			>
				<v-timeline
					align="start"
					direction="vertical"
					density="comfortable"
					class="overflow-y-auto"
					line-thickness="1"
					fill-dot
				>
					<v-timeline-item
						v-for="(stage, i) in stages"
						:key="i"
						dot-color="white"
					>
						<template #opposite>
							<v-chip
								class="ma-0"
								v-if="stage.status=== 'processing'"
							>current
							</v-chip>
						</template>
						<template #icon>
							<v-avatar
								:color="stage.status  === 'completed'
								? 'transparent' : stage.status === 'processing'
								?  stage.color : 'white'"
								:icon="stage.icon"
							/>
						</template>
						<v-card
							min-width="300"
							v-if="stage.status === 'processing' || stage.status === 'completed'"
						>
							<v-card-title :class="['text-body-2 text-center', `bg-${stage.color}`]">
								{{ $t(stage.title) }}
							</v-card-title>
							<v-card-text class="bg-white  pa-1">
								<v-sheet
									v-if="stage.value==='ENTRY'"
									class="d-flex flex-column"
								>
									<EntryUtilDetailHistory
										:jewelry-id="item.id"
										:min-height="400"
									/>
								</v-sheet>
								<div v-else>
									<v-timeline>
										<v-timeline-item>{{ stage.title }}</v-timeline-item>
									</v-timeline>
								</div>
							</v-card-text>
						</v-card>
					</v-timeline-item>
				</v-timeline>
			</v-sheet>
		</div>
	</v-card>
</template>

<style scoped>

</style>