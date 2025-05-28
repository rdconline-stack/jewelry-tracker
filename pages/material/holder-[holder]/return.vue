<script
	setup
	lang="ts"
>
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
		width: 120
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
		if (res) {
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
	<v-data-table-server
		fixed-header
		hover
		:height="$vuetify.display.height - 215"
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
			<UtilLoading/>
		</template>
		
		<template #item.createdByProfile="{value, item}">
			<UtilUserCreatedByProfile
				:item="value"
				:date="item.createdAt"
				:show-time-ago="true"
			/>
		</template>
		<template #item.photoUrls="{value, item}">
			<div class="d-flex ga-1 justify-center">
				<UtilImage
					:src="value"
					:cover="true"
					:dialog="true"
					:width="80"
					:height="68"
				/>
				<UtilNoteView
					:height="68"
					:width="120"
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
		<template #item.quantity="{value}">
			<div class="font-weight-bold">{{ value }}</div>
		</template>
		<template #item.action="{item}">
			<div
				v-if="item.isAccepted"
				class="d-flex flex-row ga-2 align-center justify-end"
			>
				<UtilUserCreatedByProfile
					class="bg-green-lighten-5"
					:item="item.updatedByProfile"
					:date="item.updatedAt"
					:show-time-ago="true"
				/>
			</div>
			<div v-else-if="!item.isAccepted">
				<v-btn
					block
					height="50"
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
	<v-dialog
		v-model="dialog"
		persistent
		width="auto"
	>
		<UtilAskToDelete
			:text="`បញ្ជាក់ទទួលស្តុកទម្ងន់៖ ${selectedItem.quantity} ?`"
			type="info"
			icon="mdi-check-circle"
			@disprove="() => {
                    dialog = false;
                }"
			@confirm="onSubmitAccept"
		/>
	</v-dialog>
</template>

<style scoped>

</style>