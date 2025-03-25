<script
	setup
	lang="ts"
>
import {JewelryFormReturn, JewelryProgressAssembly} from "#components";
import type {Header} from "~/types/type";
import {ref} from "vue";

const {back} = useRouter();


const itemPerPage = ref(25);

const headers: Header[] = [
	{
		title: $t('index'),
		key: 'index',
		width: 20,
		sortable: false,
		align: 'start'
	},
	{
		title: $t('type'),
		key: 'type',
		value: 'isManufacturing',
		sortable: true,
		align: 'start'
	},
	{
		title: $t('jewelryInfo'),
		key: 'jewelryInfo',
		sortable: false,
		align: 'center'
	},
	{
		title: $t('customer'),
		key: 'customer',
		value: 'customerId',
		sortable: false,
		align: 'center',
	},
	{
		title: $t('weightLatest'),
		key: 'weight',
		sortable: false,
		align: 'end'
	},
	{
		title: $t('assemblyPhoto'),
		key: 'assemblyUrl',
		sortable: false,
		align: 'center'
	},
	{
		title: $t('stonePhoto'),
		key: 'stoneUrl',
		sortable: false,
		align: 'center'
	},
	{
		title: $t('reason'),
		key: 'reason',
		align: 'center',
		sortable: false
	},
	{
		key: 'updatedAt',
		sortable: false,
		align: 'end',
		width: 220
	},
	
	{
		title: $t('action'),
		key: 'action',
		sortable: false,
		align: 'end'
	}
];

const dialog = ref(false)
const componentDynamic = shallowRef();
const eventAndProp = shallowRef({
	prop: {},
	event: {}
})

const componentRef = ref()

const filter = ref({
	isDeleted: true,
	onlyMe: false,
	status_stock: null,
	isManufacturing: null,
	materialCode: null,
	netLevel: null,
	orderNumber: null,
	search: null,
	customerGroup: null,
	customerId: null,
	categoryId: null,
	orderBy: 'updated_at',
	orderDir: 'desc',
});

const currentPage = ref(1);
const date = ref<'created' | 'updated'>('updated');
const showReference = ref<boolean>(false);
const refresh = () => {
	currentPage.value = 1;
	componentRef.value.onFilter()
};
const onProgress = (item: any) => {
	componentDynamic.value = JewelryProgressAssembly;
	eventAndProp.value = {
		prop: {
			item
		},
		event: {
			close
		}
	}
	dialog.value = true
}
const onReturn = (item: any) => {
	componentDynamic.value = JewelryFormReturn
	eventAndProp.value = {
		event: {
			close
		},
		prop: {
			item
		}
	}
	dialog.value = true
}
const close = (event: any) => {
	if (event) {
		refresh()
	}
	dialog.value = false
}
onMounted(() => {
	refresh()
})
</script>

<template>
	<v-toolbar
		density="compact"
	>
		<template #prepend>
			<v-btn
				rounded
				color="primary"
				class="font-weight-bold"
				variant="tonal"
				prepend-icon="mdi-arrow-left-circle"
				:text="$t('back')"
				@click="back"
			></v-btn>
		</template>
		<template #title>
			<h5>តារាងគ្រឿងលុប</h5>
		</template>
	</v-toolbar>
	<div class="d-flex flex-row justify-start align-center pa-1">
		<div>
			<v-text-field
				width="280"
				:label="$t('search')"
				hide-details
				v-model="filter.search"
				@keydown.enter="refresh"
			/>
		</div>
	</div>
	<UtilTableServer
		ref="componentRef"
		:item-per-page="itemPerPage"
		:filter
		url="/api/jewelry_list"
		#default="{loading, items, pagination, handlerPagination}"
	>
		<v-divider/>
		<v-data-table-server
			v-model:page="currentPage"
			v-model:items-per-page="itemPerPage"
			:headers
			:items="items"
			:loading
			:height="$vuetify.display.height - 218"
			:itemsLength="pagination?.totalRecord || 0"
			:itemsPerPageText="$t('itemsPerPageText')"
			@update:itemsPerPage="handlerPagination({limit: $event})"
			@update:page="handlerPagination({page: $event})"
			@update:sortBy="handlerPagination({sortBy: $event})"
			hover
			fixed-header
			fixed-footer
		>
			<template #loading>
				<UtilLoading/>
			</template>
			<template #no-data>
				<UtilEmpty
					:text="$t('noData')"
				/>
			</template>
			<template #item.index="{value}">
				{{ value }}.
			</template>
			<template #item.type="{item, value}">
				<v-sheet
					width="110"
					class="d-flex flex-column align-start ga-1"
				>
					<v-chip
						variant="tonal"
						color="success"
						append-icon="mdi-hexagram"
						label
						size="small"
						v-if="!value"
						:text="$t('fix')"
					></v-chip>
					<v-chip
						variant="flat"
						color="primary"
						append-icon="mdi-folder-alert"
						label
						size="small"
						v-if="value"
					>
						{{ $t('manufacturing') }}
					</v-chip>
					<div class="d-flex flex-row align-center">
						<v-icon
							size="small"
							icon="mdi-clipboard-list"
						/>
						<v-badge
							floating
							color="success"
							content="លក់ចេញ"
							:model-value="item.stockStatus == 'SOLD'"
						>
							<div class="text-indigo font-weight-bold">:{{ item.orderNumber || 'គ្មានលេខបញ្ជី' }}</div>
						</v-badge>
					</div>
					<div class="d-flex flex-row">
						{{ $t(item.manufacturingStage || item.productionStep.toLowerCase()) }}
						<!--										<LogicStageStatus-->
						<!--											:status="item.manufacturingStageStatus"-->
						<!--											#="{color, icon}"-->
						<!--										>-->
						<!--											<v-icon-->
						<!--												:icon="icon"-->
						<!--												:color="color"-->
						<!--											></v-icon>-->
						<!--										</LogicStageStatus>-->
						<!--						<v-chip v-if="item.stockStatus == 'SOLD'">{{ $t('sold') }}</v-chip>-->
					</div>
				</v-sheet>
			</template>
			
			
			<template #header.jewelryInfo>
				<v-btn-toggle
					mandatory
					border
					divided
					density="compact"
					v-model="showReference"
				>
					<v-btn :value="false">{{ $t('current') }}</v-btn>
					<v-btn :value="true">{{ $t('reference') }}</v-btn>
				</v-btn-toggle>
			</template>
			<template #item.jewelryInfo="{item}">
				<div class="d-flex justify-center">
					<v-badge
						rounded
						color="error"
						v-model="item.isLocked"
						offset-y="12"
						offset-x="20"
					>
						<template #badge>
							<div>{{ $t('locked') }}
								<v-icon>mdi-lock</v-icon>
							</div>
						</template>
						<UtilJewelryInformation
							@selected="onProgress(item)"
							:showReference
							class="mt-1"
							:item
							:width="330"
							:show-material="true"
							:dialog-image="true"
						/>
					</v-badge>
				</div>
			</template>
			<template #item.customer="{value}">
				<div class="d-flex align-center justify-center">
					<LogicCustomer
						:id="value"
						#="{customerName, color, group, phone}"
					>
						<v-card
							variant="tonal"
							min-width="200"
							class="pa-2 flex-column "
						>
							<div class="d-flex flex-row justify-space-between"><strong :class="`text-${color}`">{{
									group
								}}:</strong>
								<div class="text-right flex-fill">{{ customerName }}</div>
							</div>
							<div class="text-right font-weight-bold">{{ phone }}</div>
						</v-card>
					</LogicCustomer>
				</div>
			</template>
			<template #header.updatedAt>
				<div>
					<v-btn-toggle
						density="compact"
						border
						mandatory
						divided
						v-model="date"
					>
						<v-btn
							size="small"
							value="created"
							:text="$t('create')"
						/>
						<v-btn
							size="small"
							value="updated"
							:text="$t('edit')"
						/>
					</v-btn-toggle>
				</div>
			</template>
			<template #item.updatedAt="{item}">
				<div class="d-flex justify-end">
					<UtilUserCreatedByProfile
						:width="220"
						v-if="item[date+'ByProfile']"
						:item="item[date+'ByProfile']"
						:date="item[date+'At']"
						:show-time-ago="true"
					/>
				</div>
			</template>
			<template #item.weight="{ item}">
				<v-chip
					v-if="item.updatedWeight"
					color="primary"
					class="font-weight-bold"
				>{{ formatNum(item.updatedWeight, 'standard', 1) }}
				</v-chip>
				<!--				<JewelryCardWeight :item/>-->
			</template>
			<template #header.assemblyUrl="{ column }">
				<div>
					<span>{{ column.title }}</span>
					<v-icon icon="mdi-diameter-outline"/>
				</div>
			</template>
			<template #header.stoneUrl="{ column }">
				<div>
					<span>{{ column.title }}</span>
					<v-icon icon="mdi-rhombus-outline"/>
				</div>
			</template>
			<template #item.assemblyUrl="{value}">
				<div class="d-flex justify-center">
					<UtilPhotos
						:width="120"
						:src="value"
					/>
				</div>
			</template>
			<template #item.stoneUrl="{value}">
				<UtilPhotos
					:width="120"
					:src="value"
				/>
			</template>
			<template #item.notes="{value}">
				<div
					class="d-flex justify-end"
					v-if="value"
				>
					<UtilNoteView
						:width="145"
						:note="value[0]"
					/>
				</div>
			</template>
			<template #item.reason="{item}">
				<div class="d-flex flex-row align-center ga-1">
					<UtilPhotos
						:height="75"
						:src="item.activityAvatarUrl"
					/>
					<UtilNoteView
						:note="item.activityNote || ''"
						:height="75"
						:width="120"
					/>
				</div>
			</template>
			<template #item.action="{item}">
				<v-btn
					:disabled="!useMenu().checkKey('jewelry:restore-work')"
					@click="onReturn(item)"
					:text="$t('returnToWork')"
					append-icon="mdi-restore"
				/>
			
			</template>
		</v-data-table-server>
	</UtilTableServer>
	<v-dialog
		v-model="dialog"
		persistent
		width="auto"
	>
		<component
			:is="componentDynamic"
			v-bind="eventAndProp.prop"
			v-on="eventAndProp.event"
		/>
	</v-dialog>
</template>

<style scoped>

</style>