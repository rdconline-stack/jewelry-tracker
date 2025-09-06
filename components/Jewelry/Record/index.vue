<script
	setup
	lang="ts"
>

const prop = withDefaults(defineProps<{
	jewelryId: number;
	validDialog?: boolean;
	height?: string | number;
}>(), {
	validDialog: true,
	height: '650'
})

const loading = ref(false);

const cast = ref<any[]>([]);
const complements = ref([]);
const entries = ref<any[]>([]);
const timeline = ref([]);
const once = ref(false);
const isTimeline = ref(false);

const id = ref<number | null>(null);
const fetchData = async () => {
	loading.value = true;
	try {
		const {
			cast: castResponse,
			complements: complementsResponse,
			entries: entriesResponse,
			timeline: timelineResponse,
		} = await useJewelry().historyById(id.value);
		if (castResponse) cast.value = castResponse;
		else cast.value = []
		if (complementsResponse) {
			if (!once.value) {
				complements.value.push({
					id: prop.jewelryId,
					jewelryCode: 'ដើម',
					isMain: true
				});
				(complementsResponse || []).forEach((c) => {
					complements.value.push({
						id: c.id,
						jewelryCode: c.jewelryCode,
						isMain: false
					})
				})
			}
			once.value = true
		}
		if (timelineResponse) timeline.value = timelineResponse;
		else timeline.value = []
		if (entriesResponse) entries.value = entriesResponse;
		else entries.value = [];
	} catch (e) {
		console.error(e);
	} finally {
		loading.value = false;
	}
};

watch(() => id.value, () => {
	if (!loading.value) fetchData();
})
onMounted(() => {
	id.value = prop.jewelryId
})


</script>

<template>
	<div
		
		v-if="complements && complements.length > 1"
	>
		<JewelryRecordElementComplements
			v-model="complements"
			v-model:id="id"
		/>
		<v-divider class="mt-1"></v-divider>
	</div>
	<div
		v-if="!(entries.length == 0 && cast.length ==0)"
	>
		<div class="d-flex flex-row">
			<v-spacer/>
			<v-checkbox
				hide-details
				density="comfortable"
				v-model="isTimeline"
			>
				<template #prepend>
					<span>លម្អិត</span>
				</template>
			</v-checkbox>
		</div>
		<v-divider class="mt-1"/>
	</div>
	<v-sheet
		:height
		min-width="680"
		class="overflow-y-auto"
	>
		<UtilLoading
			v-if="loading"
			icon="mdi-record-rec"
			color="warning"
		/>
		<template v-else>
			
			<template v-if="!isTimeline">
				<JewelryRecordElementEntries v-model="entries">
					<template #cast>
						<JewelryRecordElementCast
							:valid-dialog="validDialog"
							v-model="cast"
						/>
					</template>
				</JewelryRecordElementEntries>
			</template>
			<JewelryRecordElementTimeline
				v-show="isTimeline || (entries.length == 0 && cast.length ==0)"
				v-model="timeline"
			/>
		</template>
	
	</v-sheet>
</template>

<style scoped>

</style>