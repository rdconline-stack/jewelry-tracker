<script setup lang="ts">
import type {Header} from "~/types/type";
import type {Pagination} from "~/types/pagination";

const prop = defineProps<{
	id: number;
	item?: any;
}>();
const emit = defineEmits(['change'])
const dialog = ref(false);
const loading = ref(false);
const headers = ref<Header[]>([
	{
		title: $t('index'),
		key: 'index',
		width: 20,
		sortable: false,
	},
	{
		title: $t('createdBy'),
		key: 'createdByProfile',
		align: 'center',
		sortable: false,
		width: 180
	},
	{
		title: $t('createdAt'),
		key: 'createdAt',
		align: 'start',
		sortable: false,
	},
	{
		title: $t('photo'),
		key: 'photoUrls',
		sortable: false,
		align: 'center',
	},
	{
		title: $t('info'),
		key: 'info',
		sortable: false,
		align: 'center',
	},
	{
		title: $t('weight'),
		key: 'quantity',
		sortable: false,
		align: 'center',
	},
	{
		title: '...',
		key: 'action',
		sortable: false,
		align: 'end',
	}
]);
const categoryMap = await useMaterial().categoryCategoryMap();
const filter = ref<any>({
	toUserId: null,
	isDeleted: false,
});
const itemsPerPage = ref(10);
const serverItems = ref<any[]>([]);
const serverPagination = ref<Pagination | any>();
const totalRecords = ref<number>(0);
const serverSummary = ref<any>();
const selectedItem = ref<any>();
const loadItems = async () => {
	filter.value.toUserId = prop.id;
	loading.value = true;
	const {records, pagination, summary} = await useMaterial().listMaterialTransfer(filter.value || {})
	if (records) {
		serverItems.value = records || [];
	}
	if (serverPagination) {
		serverPagination.value = pagination;
		totalRecords.value = serverPagination.value.totalRecord;
	}
	if (summary) {
		serverSummary.value = summary;
	}
	loading.value = false;
}
const handlerPagination = (event: any) => {
	filter.value = useUtil().handlePageChange(event, filter.value);
	loadItems();
}
const onAccept = (item: any) => {
	selectedItem.value = item;
	dialog.value = true;
}
const onSubmitAccept = async () => {
	if (selectedItem.value) {
		const res = await useMaterial().updateTransfer({id: selectedItem.value.id, isAccepted: true});
		if (res){
			emit('change', res);
		}
		dialog.value = false;
		await loadItems()
	}
}
onMounted(async () => {
	await loadItems();
})
</script>


<template>
	<div>
		<v-data-table-server
			fixed-header
			hover
			:height="$vuetify.display.height - 225"
			:loading="loading"
			:headers="headers"
			:items="serverItems"
			:itemsPerPage="itemsPerPage"
			:itemsLength="totalRecords"
			:itemsPerPageText="$t('itemsPerPageText')"
			@update:itemsPerPage="handlerPagination({limit: $event})"
			@update:page="handlerPagination({page: $event})"
			@update:sortBy="handlerPagination({sortBy: $event})"
		>
			<template #top>
				<div class="d-flex align-center ga-2 pa-4">
					<v-icon>mdi-transfer-down</v-icon>
					<div>{{ $t('table') + ' ' + $t('accept') + ' ' + $t('return') }}</div>
				</div>
				<v-divider></v-divider>
			</template>
			<template #no-data>
				<UtilEmpty
					:title="$t('noData')"
				/>
			</template>
			<template #loading>
				<v-skeleton-loader type="table-row@2"></v-skeleton-loader>
			</template>
			
			<template #item.createdByProfile="{value}">
				<UtilUser
					:first-name="value.firstname"
					:last-name="value.lastname"
					:avatar-url="value.coverbackground"
				/>
			</template>
			<template #item.createdAt="{value}">
				<UtilDateView
					class="text-caption"
					:date="value"
					:show-day="true"
					format="DD/MM/YYYY hh:mm"
				/>
			</template>
			<template #item.photoUrls="{value}">
				<UtilImage
					:src="value"
					:cover="true"
					:dialog="true"
					:width="80"
					:height="50"
				/>
			</template>
			<template #item.info="{item}">
				<v-card class="d-flex flex-column justify-center pa-1 align-start" elevation="0" border max-width="300">
					<div class="d-flex ga-3">
						<v-chip
							v-if="item.categoryId"
							label
							size="small"
							class="font-weight-bold"
							variant="elevated"
							color="indigo-lighten-5"
							elevation="1"
						>{{ categoryMap[item?.categoryId].title }}
						</v-chip>
						<span>{{ item.title }}</span>
					</div>
					<UtilMaterialView
						:code="item.materialCode"
						:level="item.netLevel"
					/>
				</v-card>
			</template>
			<template #item.quantity="{value}">
				<div class="font-weight-bold">{{ value }}</div>
			</template>
			<template #item.action="{item}">
				<div v-if="item.isAccepted" class="d-flex flex-row ga-2 align-center">
					<UtilUser
						class="my-1"
						:first-name="item.updatedByProfile?.firstname "
						:last-name="item.updatedByProfile?.lastname"
						:avatar-url="item.updatedByProfile?.coverbackground"
					/>
					<UtilDateView
						class="text-caption"
						:date="item.updatedAt"
						format="DD/MM/YYYY hh:mm"
						:show-day="true"
					/>
				</div>
				<div v-else-if="!item.isAccepted">
					<v-btn
						variant="elevated"
						elevation="5"
						color="indigo"
						:text="$t('accept')"
						append-icon="mdi-arrow-down"
						@click="onAccept(item)"
					></v-btn>
				</div>
			</template>
		</v-data-table-server>
	</div>
	<div>
		<v-dialog
			v-model="dialog"
			persistent
			width="auto"
		>
			<UtilAskToDelete
				:text="`បញ្ជាក់ទទួលស្តុកទម្ងន់៖ ${selectedItem.quantity} ?`"
				type="error"
				@disprove="() => {
                    dialog = false;
                }"
				@confirm="onSubmitAccept"
			/>
		</v-dialog>
	</div>
</template>

<style scoped>

</style>