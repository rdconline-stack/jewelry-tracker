<script
	setup
	lang="ts"
>
import type {GemTableData} from "~/types/gem";
import type {Header} from "~/types/type";
import {GemDetail} from "#components";
import type {Pagination} from "~/types/pagination";

const headers = ref<Header[]>([
	{
		title: $t('index'),
		key: 'index',
		width: 20,
		sortable: false,
		value: (e: GemTableData) => e.index + '.'
	},
	{
		title: $t('info'),
		key: 'code',
		sortable: false,
	},
	{
		title: $t('customer'),
		key: 'customerId',
		sortable: false,
		align: 'center'
	},
	{
		title: $t('photo'),
		key: 'photo',
		align: 'center',
		sortable: false,
	},
	{
		title: $t('createdAt'),
		key: 'createdAt',
		align: 'start'
	},
	{
		title: $t('createdBy'),
		key: 'createdByProfile',
	},
	{
		title: $t('quantity') + '(P)',
		key: 'quantity',
		sortable: false,
		align: 'end'
	},
	{
		title: $t('weight') + '(Ct)',
		key: 'weight',
		sortable: false,
		align: 'end'
	},
	{
		title: '',
		key: 'action',
		align: 'end',
		sortable: false
	},
	{
		title: $t('preparePhoto') + '📷',
		key: 'preparePhotoUrl',
		sortable: false,
		align: 'center',
		value: (e: GemTableData) => e.prepareUrl,
	},
	{
		title: $t('addPrepareSet') + '💎',
		key: 'prepare',
		sortable: false,
		align: 'center'
	},
]);

const loading = ref(false);
const dialog = ref(false);
const componentType = shallowRef();
const eventAndProp = shallowRef({
	prop: {},
	event: {},
})
const serverItems = ref<GemTableData[]>();
const paginationServer = ref<Pagination>()
const itemsPerPage = ref(15);
const filter = ref<any>()
const fetchItem = async () => {
	loading.value = true;
	const {records, pagination} = await useGem().list(filter.value);
	if (records) {
		serverItems.value = records;
	}
	if (pagination) {
		paginationServer.value = pagination
	}
	loading.value = false;
}
const detail = (selectedItem: GemTableData) => {
	eventAndProp.value = {
		prop: {
			item: selectedItem
		},
		event: {
			close: close
		}
	}
	componentType.value = GemDetail;
	dialog.value = true
}
const close = (event: any) => {
	if (event) {
		fetchItem();
	}
	dialog.value = false
}
const onFilter = (event: any) => {
	filter.value = event
	fetchItem();
}
const onAdd = () => {
	navigateTo({
		name: 'gem_report-add'
	})
}
const onPrepare = (item: GemTableData) => {
	navigateTo({
		name: 'gem_report-detail-id',
		params: {
			id: item.id,
		}
	})
}
onMounted(() => {
	useStone().listSizeChart();
	useStone().list();
	useStone().listShape();
	useCustomer().list();
	fetchItem();
});
</script>

<template>
	<GemFilter
		v-model="loading"
		@filter="onFilter"
	>
		<v-btn
			color="success"
			class="mr-2"
			:text="$t('createGem')"
			@click="onAdd"
		>
		</v-btn>
	</GemFilter>
	<v-data-table-server
		hover
		v-model:items-per-page="itemsPerPage"
		:headers
		:loading
		:items-per-page-text="$t('itemsPerPageText')"
		:items="serverItems"
		:items-length="serverItems?.length || 0"
		:height="$vuetify.display.height - 185"
	>
		<template #no-data>
			<UtilEmpty/>
		</template>
		<template #loading>
			<v-skeleton-loader type="list-item-avatar-three-line@2"></v-skeleton-loader>
		</template>
		<template #item.code="{item}">
			<div class="text-primary font-weight-bold">{{ item.jewelryCode }}</div>
			<div class="pt-1">{{ item.grade }}-{{ item.size }}</div>
		</template>
		<template #item.customerId="{value}">
			<LogicCustomer
				v-if="value"
				:id="value"
				#="{customerName,group}"
			>
				<v-hover #default="{props, isHovering}">
					<div class="d-flex flex-row align-center justify-center">
						<v-card
							v-bind="props"
							min-width="150"
							max-width="200"
							border
							elevation="0"
							height="50"
							class="d-flex align-center px-2"
							:class="{'bg-indigo-lighten-5 cursor-pointer': isHovering}"
						>
							<div class="font-weight-bold">{{ group }}-</div>
							<div>{{ customerName }}</div>
						</v-card>
					</div>
				</v-hover>
			</LogicCustomer>
		</template>
		<template #item.photo="{item}">
			<div class="py-1 d-flex align-center justify-center">
				<UtilImage
					:width="120"
					:height="80"
					:src="item.avatarUrl"
					:dialog="true"
				/>
			</div>
		</template>
		<template #item.createdByProfile="{value}">
			<UtilUserCreatedByProfile
				v-if="value"
				:item="value"
			/>
		</template>
		<template #item.createdAt="{value}">
			<UtilDateView
				v-if="value"
				:date="value"
				format="DD/MM/YYYY hh:mm A"
				:show-day="true"
			/>
		</template>
		<template #item.action="{item}">
			<v-btn
				class="font-weight-bold"
				variant="tonal"
				color="warning"
				@click="detail(item)"
				:text="$t('infoGem')"
				append-icon="mdi-clipboard-list-outline"
			/>
		</template>
		<template #item.prepare="{item}">
			<v-btn
				v-if="item.isCounted"
				class="font-weight-bold"
				variant="tonal"
				color="success"
				append-icon="$complete"
				:text="$t('prepared')"
			/>
			<v-btn
				v-if="!item.isCounted"
				variant="flat"
				:text="$t('addPrepareSet')"
				color="error"
				append-icon="$requireProgress"
				@click="onPrepare(item)"
			></v-btn>
		</template>
	</v-data-table-server>
	<v-dialog
		v-model="dialog"
		persistent
		width="auto"
	>
		<component
			:is="componentType"
			v-bind="eventAndProp.prop"
			v-on="eventAndProp.event"
		/>
	</v-dialog>
</template>

<style scoped>

</style>