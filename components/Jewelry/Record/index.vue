<script
	setup
	lang="ts"
>
import {statuesWax} from "~/types/utilities-filter";

const prop = defineProps<
	{
		jewelryId: number;
	}
>()

const castStatues = statuesWax;
const castStatusMap = computed(() => {
	let map: any = {};
	castStatues.forEach(l => {
		map[l.value] = l
	})
	return map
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
		if (entriesResponse) entries.value = entriesResponse;
		if (timelineResponse) timeline.value = timelineResponse;
	} catch (e) {
		console.error(e);
	} finally {
		loading.value = false;
	}
};


</script>

<template>
	<v-sheet
		height="700"
		width="680"
	>
		<UtilLoading v-if="loading"/>
		<template v-else>
			<JewelryRecordElementEntries v-model="entries"/>
		</template>
	
	</v-sheet>
</template>

<style scoped>

</style>