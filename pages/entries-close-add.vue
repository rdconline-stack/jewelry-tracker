<script
	setup
	lang="ts"
>
import {StatementCreatePickDate} from "#components";

const {back} = useRouter();


const date = ref();

const updateDate = (event: any) => {
	date.value = event
}

const {data, status} = await useLazyAsyncData(`cast-by-day`, () => useCast().listCast({
	dateFilter: 'cast_date',
	startDate: useDateFormat(date.value, 'YYYY-MM-DD').value,
	endDate: useDateFormat(date.value, 'YYYY-MM-DD').value,
	status: 'cut',
	limit: 100
}), {
	immediate: false,
	watch: [date]
})
const casts = computed(() => {
	if (status.value == 'success') {
		return data.value?.records
	}
	return []
});

const selectedCast = ref(null)


const categories = computed<any>(() => {
	const cats = useState('entryCategories');
	return cats.value ? cats.value : [];
})

const filter = ref({
	createdBys: null,
	status: 'closable',
	categoryId: null,
	entryNumber: null,
	isStatement: true,
});
const selectedItems = ref<any[]>([]);

const resetFilter = () => {
	filter.value.createdBys = null;
	filter.value.categoryId = null;
	filter.value.entryNumber = null;
	selectedItems.value = [];
	
}

const currentPage = ref(1);


</script>

<template>
	<v-toolbar
		density="compact"
		elevation="0"
	>
		<template #prepend>
			<v-btn
				class="font-weight-bold"
				color="primary"
				prepend-icon="$back"
				rounded
				variant="tonal"
				:text="$t('return')"
				@click="date ? date=null: back()"
			/>
			<strong class="pl-2">
				{{ $t('closeEntryJewellerByDay') }}
			</strong>
		</template>
	</v-toolbar>
	<v-sheet
		:height="$vuetify.display.height - 105"
	>
		<template v-if="!date">
			<StatementCreatePickDate @selected="updateDate"/>
		</template>
		<template v-else>
			<div
				v-if="status == 'pending'"
				class="fill-height d-flex flex-column align-center justify-center"
			>
				<UtilLoading/>
			</div>
			<div
				class="d-flex flex-row ga-1 pa-1"
				v-if="status == 'success'"
			>
				<div class="flex-fill">
					<v-chip-group
						v-model="selectedCast"
						selected-class="text-primary font-weight-bold"
						mandatory
					>
						<v-chip
							v-for="cast in casts"
							:key="cast.id"
							:text="cast.remark"
							:value="cast.id"
						></v-chip>
					</v-chip-group>
					<v-divider/>
					<StatementCreateTable v-model:cast-id="selectedCast"/>
				</div>
				<v-card
					width="800"
					:height="$vuetify.display.height - 115"
					border
				></v-card>
			</div>
		</template>
	</v-sheet>
	<!--	<div class="d-flex flex-row">-->
	<!--		<v-sheet class="flex-fill">-->
	<!--			<UtilTableServer-->
	<!--				:item-per-page="itemPerPage"-->
	<!--				url="/api/entry/list"-->
	<!--				#="{items,loading,onFilter,pagination, handlerPagination, summary,counts}"-->
	<!--			>-->
	<!--				<v-data-table-server-->
	<!--					hover-->
	<!--					class="text-body-2"-->
	<!--					fixed-header-->
	<!--					return-object-->
	<!--					show-select-->
	<!--					v-model="selectedItems"-->
	<!--					:headers-->
	<!--					:height="$vuetify.display.height - 225"-->
	<!--					:items-length="pagination?.totalRecord || 0"-->
	<!--					:items-->
	<!--					:loading-->
	<!--					:items-per-page-text="$t('itemsPerPageText')"-->
	<!--					v-model:page="currentPage"-->
	<!--					v-model:items-per-page="itemPerPage"-->
	<!--					@update:page="(page:any) => {-->
	<!--						handlerPagination({page: page})-->
	<!--					}"-->
	<!--				>-->
	
	<!--				-->
	<!--				</v-data-table-server>-->
	<!--			</UtilTableServer>-->
	<!--		</v-sheet>-->
	<!--		<v-card-->
	<!--			width="400"-->
	<!--			min-width="400"-->
	<!--			class="border ma-1 d-flex flex-column"-->
	<!--			rounded-->
	<!--		>-->
	<!--			<v-card-title class="pa-3 d-flex flex-row ga-3 text-subtitle-1">-->
	<!--				<v-badge-->
	<!--					color="error"-->
	<!--					:content="selectedItems.length"-->
	<!--				>-->
	<!--					<v-icon icon="mdi-list-box-outline"/>-->
	<!--				</v-badge>-->
	<!--				<span>{{ $t('total') + $t('entry') }}</span>-->
	<!--			</v-card-title>-->
	<!--			<v-divider/>-->
	<!--			<div class="d-flex flex-row justify-space-between pa-3 font-weight-bold">-->
	<!--				<div class="d-flex flex-row ga-2">-->
	<!--					<v-icon icon="mdi-necklace"/>-->
	<!--					<span>{{ $t('quantity') + $t('jw') }}:</span>-->
	<!--				</div>-->
	<!--				<v-chip class="font-weight-bold">{{ formatNum(sumArray(selectedItems, 'totalCount')) }}</v-chip>-->
	<!--			</div>-->
	<!--			<div class="d-flex flex-row justify-space-between pa-3 font-weight-bold">-->
	<!--				<div class="d-flex flex-row ga-3">-->
	<!--					<v-icon icon="mdi-arrow-top-right-thin-circle-outline"/>-->
	<!--					<span>{{ $t('weightInit') }}:</span></div>-->
	<!--				<v-chip-->
	<!--					variant="text"-->
	<!--					class="font-weight-bold text-body-1"-->
	<!--					color="indigo"-->
	<!--				>{{ formatNum(sumArray(selectedItems, 'weightInit')) }}-->
	<!--				</v-chip>-->
	<!--			</div>-->
	<!--			<div class="d-flex flex-row justify-space-between pa-3 ">-->
	<!--				<div class="d-flex flex-row ga-3">-->
	<!--					<v-icon icon="mdi-barley"/>-->
	<!--					<span>{{ $t('weightSpare') }}:</span></div>-->
	<!--				<v-chip-->
	<!--					variant="text"-->
	<!--					color="indigo-accent-4"-->
	<!--					class="text-body-1 font-weight-bold"-->
	<!--				>{{ formatNum(sumArray(selectedItems, 'weightSpare')) }}-->
	<!--				</v-chip>-->
	<!--			</div>-->
	<!--			<div class="d-flex flex-row justify-space-between pa-3 ">-->
	<!--				<div class="d-flex flex-row ga-3">-->
	<!--					<v-icon icon="mdi-plus-circle"/>-->
	<!--					<span>{{ $t('weight') + $t('add') }}:</span></div>-->
	<!--				<v-chip-->
	<!--					variant="text"-->
	<!--					class="text-body-1"-->
	<!--				>{{-->
	<!--						formatNum(sumArray(selectedItems, 'weightAddedMaterial') + sumArray(selectedItems, 'weightAddedStone'))-->
	<!--					}}-->
	<!--				</v-chip>-->
	<!--			</div>-->
	<!--			<div class="d-flex flex-row justify-space-between pa-3 ">-->
	<!--				<div class="d-flex flex-row ga-3">-->
	<!--					<v-icon icon="mdi-shimmer"/>-->
	<!--					<span>{{ $t('remain') + $t('jeweller') }}:</span></div>-->
	<!--				<v-chip-->
	<!--					variant="text"-->
	<!--				>{{-->
	<!--						formatNum(sumArray(selectedItems, 'weightRemainingMaterial') + sumArray(selectedItems, 'weightRemainingStone'))-->
	<!--					}}-->
	<!--				</v-chip>-->
	<!--			</div>-->
	<!--			<div class="d-flex flex-row justify-space-between pa-3 text-warning">-->
	<!--				<div class="d-flex flex-row ga-3">-->
	<!--					<v-icon icon="mdi-tray-alert"/>-->
	<!--					<span>{{ $t('debris') + '♻' }}:</span></div>-->
	<!--				<v-chip-->
	<!--					variant="text"-->
	<!--					class="text-body-1 text-black"-->
	<!--				>{{ formatNum(sumArray(selectedItems, 'weightRemainingMaterialAudit')) }}-->
	<!--				</v-chip>-->
	<!--			</div>-->
	<!--			<div class="d-flex flex-row justify-space-between pa-3 font-weight-bold ">-->
	<!--				<div class="d-flex flex-row ga-3">-->
	<!--					<v-icon icon="mdi-arrow-bottom-left-thin-circle-outline"/>-->
	<!--					<span>{{ $t('weightUpdate') }}:</span></div>-->
	<!--				<v-chip-->
	<!--					color="indigo font-weight-bold"-->
	<!--					variant="text"-->
	<!--					class="text-body-1"-->
	<!--				>{{ formatNum(sumArray(selectedItems, 'weightUpdate')) }}-->
	<!--				</v-chip>-->
	<!--			</div>-->
	<!--			<div class="d-flex flex-row justify-space-between pa-3">-->
	<!--				<div class="d-flex flex-row ga-3 text-red">-->
	<!--					<v-icon icon="mdi-alert"/>-->
	<!--					<span>{{ $t('weightLoss') }}:</span></div>-->
	<!--				<v-chip-->
	<!--					variant="tonal"-->
	<!--					class="text-body-2 font-weight-bold"-->
	<!--					color="red"-->
	<!--				>{{ formatNum(sumArray(selectedItems, 'weightLoss')) }}-->
	<!--				</v-chip>-->
	<!--			</div>-->
	<!--			<v-spacer/>-->
	<!--			<v-divider/>-->
	<!--			<v-card-actions>-->
	<!--				<v-btn-->
	<!--					:disabled="selectedItems.length == 0"-->
	<!--					height="50"-->
	<!--					variant="flat"-->
	<!--					append-icon="mdi-card-search"-->
	<!--					block-->
	<!--					text="preview"-->
	<!--					@click="dialog=true"-->
	<!--				-->
	<!--				/>-->
	<!--			</v-card-actions>-->
	<!--		</v-card>-->
	<!--	</div>-->
	<!--	<v-dialog-->
	<!--		v-model="dialog"-->
	<!--		width="auto"-->
	<!--		persistent-->
	<!--	>-->
	<!--		<EntryClearancePreview-->
	<!--			v-model:items="selectedItems"-->
	<!--			@close="onCloseDialog"-->
	<!--		/>-->
	<!--	</v-dialog>-->
	<!--	<v-dialog-->
	<!--		v-model="dialogComponent"-->
	<!--		width="auto"-->
	<!--	>-->
	<!--		<component-->
	<!--			:is="component"-->
	<!--			v-bind="eventAndProp.prop"-->
	<!--			v-on="eventAndProp.event"-->
	<!--		/>-->
	<!--	</v-dialog>-->


</template>

<style scoped>

</style>