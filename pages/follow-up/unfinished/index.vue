<script
	setup
	lang="ts"
>


import {JewelryUnfinishedChart, JewelryUnfinishedTable} from "#components";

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
const view = ref('table')

const itemsComputed = computed(() => {
	let items = responseRecords.value.map((item: any) => {
		const parentCategory = jwCategories.value.find((cat: any) => cat.id == item.categoryId);
		return {
			categoryParentId: parentCategory?.parentId ?? item.categoryId,
			...item,
		}
	})
	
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
	useJewelry().listGrade(true)
	useJewelry().currenStatus();
	useJewelry().stages()
	useCustomer().groupList(true);
	fetchData()
})

</script>

<template>
	<div class="d-flex flex-row justify-space-between align-center pr-2">
		<FollowUpUnfinishedFilter
			v-model:filter="filter"
			:summary="responseSummary"
			:items="responseRecords"
			@refresh="fetchData"
		/>
		
		<v-btn-toggle
			mandatory
			variant="flat"
			border
			divided
			rounded
			color="indigo"
			v-model="view"
		>
			<v-btn
				append-icon="$menu"
				:text="$t('table')"
				value="table"
			>
			
			</v-btn>
			<v-btn
				:text="$t('chart') + $t('inactive')"
				append-icon="mdi-chart-bar"
				value="chart"
			></v-btn>
			<v-btn
				append-icon="mdi-face-agent"
				:text="$t('group')"
				value="group"
				to="/follow-group"
			/>
		</v-btn-toggle>
	</div>
	<v-divider/>
	<div v-if="loading">
		<UtilLoading/>
	</div>
	<div v-else>
		<JewelryUnfinishedTable
			v-if="view == 'table'"
			:items="itemsComputed"
			:summary="responseSummary"
		/>
		<JewelryUnfinishedChart
			v-if="view=='chart'"
			:items="itemsComputed"
		/>
	</div>
</template>

<style scoped>

</style>