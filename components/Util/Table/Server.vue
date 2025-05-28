<script
	setup
	lang="ts"
	generic="FilterType"
>
import type {PaginatedData, Pagination} from "~/types/pagination";

const prop = defineProps<{
	itemPerPage: number;
	filter?: FilterType;
	url: string;
}>();


const filter = ref<any>();
const filterComputed = computed(() => {
	return {...filter.value, ...prop.filter}
})
const loading = ref(false)
const serverItems = ref<any[]>([]);
const serverPagination = ref<Pagination>();
const serverSummary = ref<any>();
const serverEntryCount = ref<any>();
const currentPage = ref<number>(1);

const totalRecords = defineModel('total', {
	default: 0
})
const fetchData = async () => {
	loading.value = true;
	const {records, pagination, summary, counts} = await useAuthFetch<PaginatedData<any>>(prop.url, {
		params: filterComputed.value
	});
	if (records) {
		serverItems.value = records;
	}
	if (pagination) {
		serverPagination.value = pagination;
		totalRecords.value = pagination.totalRecord
	}
	if (summary) {
		serverSummary.value = summary
	}
	if (counts) {
		serverEntryCount.value = counts
	}
	loading.value = false;
}
const handlerPagination = (event: any) => {
	const pageFilter = useUtil().handlePageChange(event, filter.value);
	filter.value = {...filter.value, ...pageFilter};
	fetchData();
}
const movePage = (isForward: boolean) => {
	if (isForward) {
		handlerPagination({page: currentPage.value + 1});
		currentPage.value = currentPage.value + 1;
	} else {
		handlerPagination({page: currentPage.value - 1});
		currentPage.value = currentPage.value - 1;
	}
}


const onFilter = (newFilter: any = {}) => {
	filter.value = {...filter.value, ...newFilter}
	currentPage.value = 1
	handlerPagination({page: currentPage.value, limit: prop.itemPerPage});
}
defineExpose({
	onFilter
});
</script>

<template>
	<slot
		name="default"
		:items="serverItems"
		:loading="loading"
		:pagination="serverPagination"
		:movePage="movePage"
		:handlerPagination="handlerPagination"
		:currentPage="currentPage"
		:summary="serverSummary"
		:counts="serverEntryCount"
		:filter="filterComputed"
		:onFilter="onFilter"
	/>

</template>

<style scoped>

</style>