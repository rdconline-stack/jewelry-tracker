<script
	setup
	lang="ts"
>


const filter = ref<any>({
	jwCategory: [],
	grade: null,
	isComplement: false,
	isBroken: false,
	createdBy: null,
	stages: [],
	status: null,
	groupId: null,
	customerId: null,
	search: null,
	designer: null,
	isManufacturing: true,
});

const loading = ref(false)
const responseRecords = ref<any[]>([])
const responseSummary = ref<any>();
const fetchData = async () => {
	loading.value = true
	try {
		const {records, summary} = await useJewelry().unfinished({
			onlyMe: false,
			orderBy: 'updated_at',
			orderDir: 'desc',
		});
		if (records) responseRecords.value = records;
		if (summary) responseSummary.value = summary;
	} catch (e) {
		console.error(e);
	} finally {
		loading.value = false
	}
}

const jwCategories = useState<any[]>('jewelryCategories', () => {
	return []
});

const statues = ref<Array<string>>([])
const designers = ref<Array<string>>([])
const grades = ref<Array<any>>([]);
const itemsComputed = computed(() => {
	let items = responseRecords.value.map((item: any) => {
		const parentCategory = jwCategories.value.find((cat: any) => cat.id == item.categoryId);
		return {
			categoryParentId: parentCategory?.parentId ?? item.categoryId,
			...item,
		}
	})
	statues.value = [...new Set(items.map((item: any) => item.stageStatus))];
	designers.value = [...new Set(items.map((item: any) => item.modelingStaff))].filter(item => item != null)
	const gradeMap = items.reduce((acc, item) => {
		if (item.grade != null) {
			acc[item.grade] = (acc[item.grade] || 0) + 1;
		}
		return acc;
	}, {} as Record<string, number>);
	
	grades.value = Object.entries(gradeMap).map(([grade, qty]) => ({
		title: grade,
		qty
	}));
	grades.value = grades.value.sort((a, b) => a.title.localeCompare(b.title));
	
	
	// Sort by updatedAt
	items.sort((a, b) => new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime());
	
	// Apply filters
	const f = filter.value;
	
	if (f.status) items = items.filter(item => item.stageStatus === f.status);
	if (f.designer) items = items.filter(item => item.modelingStaff === f.designer);
	if (f.grade) items = items.filter(item => item.grade === f.grade);
	if (f.jwCategory?.length) items = items.filter(item => f.jwCategory.includes(item.categoryId));
	if (typeof f.isManufacturing === 'boolean') items = items.filter(item => item.isManufacturing === f.isManufacturing);
	if (f.isComplement === true) items = items.filter(item => item.complements?.length > 0);
	if (f.stages?.length) items = items.filter(item => f.stages.includes(item.stage));
	if (f.groupId) items = items.filter(item => item.customerGroup?.includes(f.groupId));
	if (f.customerId) items = items.filter(item => item.customerId === f.customerId);
	if (f.createdBy) items = items.filter(item => item.createdBy === f.createdBy);
	if (f.search) items = items.filter(item => item.jewelryCode?.toLowerCase().includes(String(f.search).toLowerCase()));
	
	return items;
});


onMounted(() => {
	useJewelry().currenStatus();
	useJewelry().stages()
	fetchData()
})

</script>

<template>
	<FollowUpUnfinishedFilter
		v-model:filter="filter"
		v-model:summary="responseSummary"
		v-model:statues="statues"
		v-model:modeling-staff="designers"
		v-model:grades="grades"
	/>
	<div>{{ filter }}</div>
	<div v-if="loading">
		<UtilLoading/>
	</div>
	<div v-else>
		<div>{{ formatNum(responseRecords.length) }}</div>
		<div>{{ itemsComputed.length }}</div>
		<HelpJsonObj :obj="responseSummary"/>
	</div>
</template>

<style scoped>

</style>