<script
	setup
	lang="ts"
	generic="FilterType"
>
import type {PaginatedData, Pagination} from "~/types/pagination";

const prop = defineProps<{
	filter: FilterType;
	url: string;
}>();


const filter = ref<any>(prop.filter)
const loading = ref(false)
const serverItems = ref<any[]>([]);
const serverPagination = ref<Pagination>();
const serverSummary = ref<any>();
const currentPage = ref<number>(1);

const fetchData = async () => {
	loading.value = true;
	const {records, pagination, summary} = await useAuthFetch<PaginatedData<any>>(prop.url, {
		params: filter.value
	});
	if (records) {
		serverItems.value = records;
	}
	if (pagination) {
		serverPagination.value = pagination;
	}
	if (summary) {
		serverSummary.value = summary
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
onMounted(() => {
	fetchData()
})
</script>

<template>
	<slot
		:items="serverItems"
		:loading="loading"
		:pagination="serverPagination"
		:movePage="movePage"
		:handlerPagination="handlerPagination"
		:currentPage="currentPage"
	/>
</template>

<style scoped>

</style>