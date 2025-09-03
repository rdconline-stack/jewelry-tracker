<script
	setup
	lang="ts"
>

const prop = withDefaults(defineProps<{
	jewelryId: number;
	validDialog?: boolean;
}>(), {
	validDialog: true,
})

const loading = ref(false);

const cast = ref<any[]>([]);
const complements = ref([]);
const entries = ref<any[]>([]);
const timeline = ref([])
const fetchData = async () => {
	loading.value = true;
	try {
		const {
			cast: castResponse,
			complements: complementsResponse,
			entries: entriesResponse,
			timeline: timelineResponse,
		} = await useJewelry().historyById(prop.jewelryId);
		if (castResponse) cast.value = castResponse;
		if (complementsResponse) complements.value = complementsResponse;
		if (timelineResponse) timeline.value = timelineResponse;
		if (entriesResponse) entries.value = entriesResponse;
		else entries.value = [];
	} catch (e) {
		console.error(e);
	} finally {
		loading.value = false;
	}
};
onMounted(() => {
	fetchData();
})


</script>

<template>
	<v-sheet
		height="700"
		min-width="680"
		class="overflow-y-auto"
	>
		<UtilLoading v-if="loading"/>
		<template v-else>
			<JewelryRecordElementEntries v-model="entries">
				<template #cast>
					<JewelryRecordElementCast
						:valid-dialog="validDialog"
						v-model="cast"
					/>
				
				</template>
			</JewelryRecordElementEntries>
		</template>
	
	</v-sheet>
</template>

<style scoped>

</style>