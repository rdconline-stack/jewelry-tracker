<script setup lang="ts">
import type {Header} from "~/types/type";
import type {Pagination} from "~/types/pagination";

const props = defineProps<{
	id: number,
	item?: any;
}>();
const emit = defineEmits(['change']);
const filter = ref<any>({
	onlyMe: true
});
const headers = ref<Header[]>([
	{
		title: $t('index'),
		key: 'index'
	},
	
	{
		title: $t('status'),
		key: 'status',
		align: 'start',
		sortable: false,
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
		width: 250
	},
	{
		title: $t('weight'),
		key: 'quantity',
		sortable: false,
		align: 'center',
	},
	{
		title: $t('transferTo'),
		key: 'toUserProfile',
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
const selectedItem = ref<any>();
const dialog = ref<boolean>(false)
const serverItems = ref<any[]>();
const serverPagination = ref<Pagination | any>();
const totalRecords = ref<number>(0);
const serverSummary = ref<any>();
const loading = ref<boolean>(false);
const categoryMap = await useMaterial().categoryCategoryMap();
const itemsPerPage = ref<number>(10);
const loadItem = async () => {
	filter.value.createdBy = props.id;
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
const onCancelSelected = (item: any) => {
	selectedItem.value = item;
	dialog.value = true;
}
const onSubmitCancel = async () => {
	if (selectedItem.value) {
		const res = await useMaterial().updateTransfer({
			id: selectedItem.value.id,
			isDeleted: true,
		});
		if (res)
			await loadItem()
		dialog.value = false;
	}
}
const handlerPagination = (event: any) => {
	filter.value = useUtil().handlePageChange(event, filter.value);
	loadItem();
}
onMounted(async () => {
	await loadItem();
})
</script>

<template>
	<div>
		<v-data-table-server
			fixed-header
			hover
			:height="$vuetify.display.height - 225"
			:headers="headers"
			:loading="loading"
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
					<v-icon>mdi-transfer-up</v-icon>
					<div>{{ $t('table') + ' ' + $t('transferOut') }}</div>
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
			<template #item.status="{item}">
				<v-chip
					v-if="item.isAccepted"
					append-icon="mdi-check"
					:text="$t('accept')"
					color="success"
					size="small"
				></v-chip>
				<v-chip
					v-if="item.isDeleted"
					append-icon="mdi-delete-circle-outline"
					:text="$t('delete')"
					color="error"
					size="small"
				></v-chip>
			</template>
			<template #item.toUserProfile="{value}">
				<UtilUser
                    v-if="value"
					:first-name="value.firstname"
					:last-name="value.lastname"
					:avatar-url="value.coverbackground"
				/>
			</template>
			<template #item.createdAt="{value}">
				<UtilDateView
					class="text-caption"
					:date="value"
					format="DD/MM/YYYY hh:mm aa"
					:show-day="true"
				/>
			</template>
			<template #item.photoUrls="{value}">
				<UtilImage
					:width="120"
					:height="80"
					:dialog="true"
					:cover="true"
					:src="value"
				/>
			</template>
			<template #item.info="{item}">
				<v-card class="d-flex flex-column justify-center pa-1 align-start" elevation="5" max-width="300">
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
			<template #item.action="{item}">
				<v-btn
					v-if="!item.isAccepted && !item.isDeleted"
					size="small"
					:text="$t('Delete')"
					@click="onCancelSelected(item)"
				></v-btn>
			</template>
		</v-data-table-server>
	</div>
	<div>
		<div>
			<v-dialog
				width="auto"
				v-model="dialog"
			>
				<UtilAskToDelete
					:text="'លុបប្រតិបត្តិការណ៍នេះ?'"
					type="error"
					@disprove="dialog=false"
					@confirm="onSubmitCancel"
				/>
			</v-dialog>
		</div>
	</div>
</template>

<style scoped>

</style>