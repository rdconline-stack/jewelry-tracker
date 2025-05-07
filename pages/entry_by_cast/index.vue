<script
	setup
	lang="ts"
>
import {CastActionPrint, CastDialogEntryByCastId, CastDialogJewelryByCastId} from "#components";

const filter = ref<any>({
	onlyMe: true,
	search: null,
	isClosed: false,
	status: 'cut',
	orderBy: 'cast_date',
	orderDir: 'desc',
});


const height = ref(174)

const loading = ref(false);
const items = ref<any[]>([]);
const summary = ref();
const pagination = ref()
const itemsPerPage = ref(15);
const currentPage = ref(1);
const getFetch = async () => {
	loading.value = true;
	const res = await useCast().listCast(filter.value);
	if (res) {
		items.value = res.records;
		summary.value = res.summary;
		pagination.value = res.pagination;
	}
	loading.value = false;
}
const updatePagination = () => {
	filter.value = {...filter.value, limit: itemsPerPage.value, page: currentPage.value};
	getFetch()
};
const componentSelected = shallowRef();
const eventAndProp = shallowRef({
	event: {},
	prop: {}
})
const dialog = ref(false)
const onPick = (item: any) => {
	componentSelected.value = CastDialogEntryByCastId
	eventAndProp.value = {
		prop: {item},
		event: {
			close: (event: any) => {
				if (event) {
					getFetch()
				}
				dialog.value = false
			}
		}
	}
	
	dialog.value = true
}
const onFilter = () => {
	currentPage.value = 1;
	filter.value = {...filter.value, limit: itemsPerPage.value, page: currentPage.value};
	getFetch()
};
const onPaperCast = (item: any) => {
	componentSelected.value = CastActionPrint;
	eventAndProp.value = {
		prop: {
			item
		},
		event: {
			close: () => {
				dialog.value = false
			}
		}
	}
	dialog.value = true
}
const onDetailJewelries = (item: any) => {
	componentSelected.value = CastDialogJewelryByCastId;
	eventAndProp.value = {
		prop: {
			item
		},
		event: {
			close: () => {
				dialog.value = false
			}
		}
	}
	dialog.value = true
}
onMounted(() => {
	getFetch();
	useEntryCategory().list()
});
onUpdated(() => {
	useStone().list()
})
</script>

<template>
	<StatementByCastFilter
		v-model:filter="filter"
		v-model:loading="loading"
		@search="onFilter"
	/>
	<v-divider></v-divider>
	<v-sheet
		v-if="loading"
		:height="$vuetify.display.height - height"
	>
		<UtilLoading/>
	</v-sheet>
	<div v-else>
		<StatementCastTable
			@update:sort="getFetch"
			v-model:sort="filter.orderDir"
			:height
			:items="items"
			@pick="onPick"
			@paper="onPaperCast"
			@jewelries="onDetailJewelries"
		/>
	</div>
	<v-divider/>
	<div class="pa-1 d-flex flex-row">
		<div
			class="d-flex flex-row align-center ga-2 text-body-2"
			v-if="summary"
		>
			<div v-for="handleBy in summary.handleBys">
				<div
					v-if="handleBy.handleBy"
					class="d-flex flex-row align-center border-e pr-2"
				>
					<v-avatar
						v-if="handleBy.handleByProfile.avatarUrl"
						:image="useImageUrl(handleBy.handleByProfile.avatarUrl, 100, 100)"
					/>
					<span>{{ handleBy.handleByProfile.fullName }}</span>:
					<v-chip
						color="primary"
						variant="flat"
					>{{ handleBy.count }}
					</v-chip>
				</div>
				<div v-else>{{ handleBy.count }}</div>
			</div>
		</div>
		<v-spacer/>
		<UtilTablePagination
			:pagination
			v-model:items-per-page="itemsPerPage"
			v-model:current-page="currentPage"
			@updated="updatePagination"
		/>
	</div>
	<v-dialog
		width="auto"
		v-model="dialog"
		persistent
	>
		<component
			:is="componentSelected"
			v-bind="eventAndProp.prop"
			v-on="eventAndProp.event"
		/>
	</v-dialog>
</template>

<style scoped>

</style>