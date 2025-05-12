<script
	setup
	lang="ts"
>
import type {ActionButton, Header} from "~/types/type";
import {MaterialDetailAddMoreStock, MaterialDetailTransferOut, MaterialFormStockItem} from "#components";

const prop = defineProps<{
	id?: number;
	item?: any;
}>();
const emit = defineEmits(['change']);
const itemComputed = computed(() => prop.item);
const route = useRoute();
const materialId = computed(() => parseInt(<string>route.query.materialId));
const dialog = ref(false);
const dialogTransferOut = ref(false);
const toggleButton = ref(0)
const actionMaterialButtons = ref<ActionButton[]>([
	{
		title: $t('add') + $t('stock'),
		icon: 'mdi-import',
		showBadge: false,
		onClick() {
			componentType.value = MaterialDetailAddMoreStock;
			propsAndEvents.value = {
				props: {
					materialId: materialId.value
				},
				events: {
					close: closeDialog
				}
			}
			dialog.value = true;
		}
	},
	{
		title: $t('transferOut'),
		icon: 'mdi-transfer-up',
		showBadge: false,
		onClick() {
			componentType.value = MaterialDetailTransferOut;
			propsAndEvents.value = {
				props: {
					item: itemComputed.value
				},
				events: {
					close: closeDialog
				}
				
			}
			dialog.value = true
		}
	},
	{
		title: $t('edit') + $t('info'),
		showBadge: false,
		icon: 'mdi-note-edit-outline',
		onClick() {
			componentType.value = MaterialFormStockItem;
			propsAndEvents.value = {
				props: {
					type: 'EDIT',
					item: itemComputed.value
				},
				events: {
					close: closeDialog
				}
			}
			dialog.value = true
		}
	}
]);
const headers = ref<Header[]>([
	{
		title: 'Nº',
		key: 'index',
		width: 20,
		sortable: false
	},
	{
		title: $t('category'),
		key: 'kind',
		sortable: false,
		width: 200
	},
	{
		title: $t('early'),
		key: 'earlyQuantity',
		sortable: false,
		align: 'start',
		width: 130
	},
	{
		title: $t('stockExecute'),
		key: 'quantity',
		sortable: false,
		align: 'end',
		width: 160
	},
	{
		title: $t('note'),
		key: 'description',
		sortable: false,
		align: 'center',
		width: 400
	},
	{
		title: $t('createdBy'),
		key: 'createdByProfile',
		sortable: false,
		align: 'end'
	},
]);
const serverItems = ref<any[]>()
const loading = ref(false);
const serverPagination = ref<any>();
const totalRecords = ref<number>(0)
const itemsPerPage = ref(15);
const serverSummary = ref(null);

const componentType = shallowRef();
const propsAndEvents = shallowRef({
	props: {},
	events: {}
})


const filter = ref<any>({
	sortBy: 'created_at',
	dir: 'desc',
	materialId: null,
	limit: 10,
	page: 1
});
const loadItems = async () => {
	loading.value = true;
	filter.value.materialId = materialId.value;
	const {records, pagination, summary} = await useMaterial().listTransactionMaterial(filter.value || {})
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
const onPageChange = (options: any) => {
	const pagination = useUtil().handlePageChange(options, filter.value)
	filter.value = {
		...filter.value,
		...pagination
	}
}
const onPrintData = () => {
	alert('Print Transaction!')
}
const closeDialog = (event: any) => {
	if (event) {
		loadItems();
		emit('change', event);
	}
	dialog.value = false;
}
onMounted(() => {
	watchEffect(async () => {
		if (materialId.value) {
			await loadItems();
		}
	})
})
</script>

<template>
	<v-data-table-server
		hover
		:headers="headers"
		:height="$vuetify.display.height - 220"
		:items="serverItems"
		:items-length="totalRecords || 0"
		:loading="loading"
		:itemsPerPageText="$t('itemsPerPageText')"
		v-model:items-per-page="itemsPerPage"
		@update:page="onPageChange({page: $event})"
		@update:sortBy="onPageChange({sortBy: $event[0]})"
		@update:itemsPerPage="onPageChange({limit: $event})"
		fixed-header
	>
		<template #top>
			<div class="d-flex align-center font-weight-bold justify-lg-space-between pa-2 pl-5">
				<div>
					<span>{{ $t('transaction') }}</span>
				</div>
				<v-btn-group
					variant="outlined"
					density="comfortable"
					class="font-weight-bold"
					divided
					mandatory
					v-model="toggleButton"
				>
					<v-btn
						v-for="action in actionMaterialButtons"
						:disabled="!itemComputed"
						:text="action.title"
						@click="action.onClick()"
					>
						<template #default>
							<div>{{ action.title }}</div>
							<v-badge
								:model-value="!!action.showBadge"
								dot
								color="error"
								floating
							>
								<v-icon>{{ action.icon }}</v-icon>
							</v-badge>
						</template>
					</v-btn>
				</v-btn-group>
			</div>
			<v-divider></v-divider>
		</template>
		<template #loading>
			<UtilLoading/>
		</template>
		<template #no-data>
			<UtilEmpty
				:title="$t('noData')"
			></UtilEmpty>
		</template>
		<template #item.type="{value}">
			<v-chip
				v-if="value"
				label
				:text="value"
				size="small"
				class="font-weight-bold"
			></v-chip>
		</template>
		<template #header.earlyQuantity="{column}">
			<div class="d-flex flex-row ga-1">
				<span>{{ column.title }}</span>
				<v-icon icon="mdi-ray-start-arrow"/>
			</div>
		</template>
		<template #item.earlyQuantity="{value}">
			<pre>{{ formatNum(value) }}</pre>
		</template>
		<template #header.quantity="{column}">
			<div class="d-flex flex-row ga-1 justify-end text-error">
				<strong>
					{{ column.title }}
				</strong>
				<v-icon icon="mdi-auto-mode"/>
			</div>
		</template>
		<template #item.quantity="{value}">
			<div
				class="font-weight-bold"
				:class="value > 0 ? 'text-indigo' : 'text-error'"
			>
				<span v-if="value > 0">+</span>
				<span v-if="value < 0">-</span>
				{{ formatNum(Math.abs(value)) }}
			</div>
		</template>
		<template #item.description="{value, item}">
			<div class="d-flex  flex-row justify-center ga-2">
				<UtilImage
					:dialog="true"
					:src="item.photoUrls"
				/>
				<UtilNoteView
					:height="65"
					:note="value || ''"
				/>
			</div>
		</template>
		<template #item.createdByProfile="{value,item}">
			<div class="d-flex justify-end">
				<UtilUserCreatedByProfile
					:date="item.createdAt"
					:item="value"
					:show-time-ago="true"
				/>
			</div>
		</template>
		<template #footer.prepend>
			<div class="pa-0 d-flex align-center mx-3">
				<v-btn
					variant="text"
					append-icon="mdi-printer"
					@click="onPrintData"
				>Print
				</v-btn>
				|
			</div>
		</template>
	</v-data-table-server>
	<v-dialog
		v-model="dialog"
		width="auto"
		no-click-animation
	>
		<component
			:is="componentType"
			v-bind="propsAndEvents.props"
			v-on="propsAndEvents.events"
		></component>
	</v-dialog>
	
	<v-dialog
		v-model="dialogTransferOut"
		persistent
		max-width="400"
	>
		<MaterialDetailTransferOut
			:item="itemComputed"
			@close="closeDialog"
		/>
	</v-dialog>
	<!--    <v-dialog-->
	<!--        width="320"-->
	<!--        persistent-->
	<!--        v-model="dialog"-->
	<!--        no-click-animation-->
	<!--    >-->
	<!--        <MaterialFormStockItem-->
	<!--            type="EDIT"-->
	<!--            :item="itemComputed"-->
	<!--            @close="closeDialog"-->
	<!--        />-->
	<!--    </v-dialog>-->
</template>

<style scoped>

</style>