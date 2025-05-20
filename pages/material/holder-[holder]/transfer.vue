<script
	setup
	lang="ts"
>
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
		key: 'index',
		sortable: false,
		width: 20,
	},
	
	{
		title: $t('status'),
		key: 'status',
		align: 'center',
		sortable: false,
		width: 140,
	},
	{
		title: $t('createdAt'),
		key: 'createdAt',
		align: 'center',
		sortable: false,
		width: 200,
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
		title: $t('weight') + $t('transferOut'),
		key: 'quantity',
		sortable: false,
		align: 'end',
		width: 120
	},
	{
		title: $t('transferTo'),
		key: 'toUserProfile',
		sortable: false,
		align: 'end',
		width: 180
	},
]);
const selectedItem = ref<any>();
const dialog = ref<boolean>(false)
const serverItems = ref<any[]>();
const serverPagination = ref<Pagination | any>();
const totalRecords = ref<number>(0);
const serverSummary = ref<any>();
const loading = ref<boolean>(false);
const categoryMap = await useMaterial().categoryCategoryMap();
const itemsPerPage = ref<number>(15);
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
const onCancelSelected = (a: any, b: any) => {
	if (!b.item.isAccepted && !b.item.isDeleted) {
		selectedItem.value = b.item;
		dialog.value = true;
	}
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
	<v-data-table-server
		fixed-header
		hover
		:height="$vuetify.display.height - 215"
		:headers="headers"
		:loading="loading"
		:items="serverItems"
		v-model:items-per-page="itemsPerPage"
		:itemsLength="totalRecords"
		:itemsPerPageText="$t('itemsPerPageText')"
		@update:itemsPerPage="handlerPagination({limit: $event})"
		@update:page="handlerPagination({page: $event})"
		@update:sortBy="handlerPagination({sortBy: $event})"
		@click:row="onCancelSelected"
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
			<UtilLoading/>
		</template>
		<template #item.status="{item}">
			<div
				v-if="item.isAccepted"
				class="pa-2 bg-success fill-height d-flex flex-column align-center justify-center ga-1"
			>
				<v-icon
					icon="mdi-send-check-outline"
				/>
				<div>{{ $t('accepted') }}</div>
			</div>
			<div
				v-else-if="item.isDeleted"
				class="pa-2 ga-1 bg-error fill-height d-flex flex-column align-center justify-center"
			>
				<v-icon
					icon="mdi-delete-variant"
				/>
				<div>{{ $t('deleted') }}</div>
			</div>
			<div
				v-else
				class="pa-2 ga-1 bg-indigo-lighten-5 fill-height d-flex flex-column align-center justify-center"
			>
				<v-icon
					icon="mdi-send-clock"
				/>
				<div>{{ $t('waitingToAccept') }}</div>
			</div>
		</template>
		<template #item.quantity="{value,item}">
			<span
				:class="
					item.isDeleted ? 'text-error font-weight-bold text-decoration-line-through'
					: item.isAccepted ? 'text-success font-weight-bold' : ''
				"
			>{{ formatNum(value) }}</span>
		</template>
		<template #item.toUserProfile="{value, item}">
			<UtilUserCreatedByProfile
				v-if="value"
				:item="value"
			/>
			<div
				class="font-weight-light"
				v-else
			>
				undefined
			</div>
		</template>
		<template #item.createdAt="{value,item}">
			<UtilUserCreatedByProfile
				v-if="item.createdByProfile"
				:item="item.createdByProfile"
				:date="value"
				:show-time-ago="true"
			/>
		</template>
		<template #item.photoUrls="{value, item}">
			<div class="d-flex justify-center ga-1">
				<UtilImage
					:width="80"
					:height="68"
					:dialog="true"
					:cover="true"
					:src="value"
				/>
				<UtilNoteView
					width="120"
					:height="68"
					:note="item.note || ''"
				/>
			</div>
		</template>
		<template #item.info="{item}">
			<div
				class="d-flex flex-column justify-center align-start ga-1 fill-height "
			>
				<div>
					<v-chip
						v-if="item.categoryId"
						label
						size="small"
						class="font-weight-bold"
					>{{ categoryMap[item?.categoryId].title }}
					</v-chip>
					<UtilMaterialView
						:code="item.materialCode"
						:level="item.netLevel"
					/>
				</div>
				<pre class="text-indigo font-weight-bold">{{ item.title }}</pre>
			</div>
		</template>
	</v-data-table-server>
	<v-dialog
		width="auto"
		v-model="dialog"
		persistent
	>
		<UtilAskToDelete
			:text="'លុបប្រតិបត្តិការណ៍នេះ?'"
			type="error"
			@disprove="dialog=false"
			@confirm="onSubmitCancel"
		/>
	</v-dialog>
</template>

<style scoped>

</style>