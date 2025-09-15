<script
	setup
	lang="ts"
>

import {EntryCartByCast} from "#components";

const prop = defineProps<{
	disabled: boolean,
}>()
const emit = defineEmits<{
	(e: 'assign', arr: any[]): void
}>()
const statusFilter = ref<'cast' | 'cut'>('cut')
const filter = ref({
	noEntry: true,
	status: 'cut',
	isClosed: false,
	orderBy: 'cast_date',
	orderDir: 'desc',
	remark: null,
	search: null
});
const itemsPerPage = ref(15);
const currentPage = ref(1);
const items = ref<any[]>([]);
const pagination = ref<any>();

const component = shallowRef();
const bind = shallowRef({
	prop: {},
	event: {}
});
const dialog = ref(false);

const loading = ref(false);
const isComplement = (c: any): boolean => {
	return !!(c.totalCount === c.complementCount);
}
const fetchData = async () => {
	loading.value = true;
	try {
		const {records, pagination: paginationResponse} = await useCast().listCast({
			...filter.value,
			limit: itemsPerPage.value,
			page: currentPage.value,
		})
		if (records) items.value = records;
		if (paginationResponse) pagination.value = paginationResponse;
	} catch (e) {
		console.log(e)
	} finally {
		loading.value = false;
	}
}
const onFilter = () => {
	currentPage.value = 1;
	if (!loading.value) fetchData()
}
const updateStatus = () => {
	if (!statusFilter.value) return;
	filter.value.status = statusFilter.value;
	switch (statusFilter.value) {
		case 'cast': {
			filter.value.noEntry = false
			break;
		}
		case 'cut': {
			filter.value.noEntry = true
			break;
		}
	}
	onFilter();
}
const reset = () => {
	const defaultFilter = {
		status: 'cut',
		isClosed: false,
		remark: null,
		search: null
	}
	Object.keys(defaultFilter).forEach((key) => {
		filter.value[key] = defaultFilter[key];
	})
	onFilter();
}
const selected = (c: any) => {
	component.value = EntryCartByCast;
	bind.value = {
		prop: {
			castId: c.id,
			isNetComplement: isComplement(c)
		},
		event: {
			close: () => {
				dialog.value = false;
			},
			selected: (arr: any[]) => {
				if (arr.length > 0) {
					const mapArr = arr.map(c => {
						return {
							...c,
							weightInit: c.weightResult,
							weightSpare: 0,
							weightJeweller: c.weightResult
						}
					})
					emit('assign', mapArr);
				}
				dialog.value = false;
			}
		}
	}
	if (c && !prop.disabled) dialog.value = true
}
onMounted(() => {
	fetchData()
})
</script>

<template>
	<div class="d-flex flex-row align-center ga-2 pa-2">
		<div>
			<v-btn-toggle
				border
				divided
				mandatory
				v-model="statusFilter"
				@update:model-value="updateStatus"
			>
				<v-btn
					color="primary"
					append-icon="mdi-account-hard-hat-outline"
					text="ចាក់រួច"
					value="cast"
				/>
				<v-btn
					append-icon="mdi-file-chart-check"
					color="success"
					text="កាត់រួច"
					value="cut"
				/>
			</v-btn-toggle>
		</div>
		<div>
			<v-text-field
				:label="$t('castNum')"
				min-width="130"
				append-inner-icon="mdi-nut"
				hide-details
				autofocus
				v-model="filter.remark"
				@keydown.enter="onFilter"
			></v-text-field>
		</div>
		<div>
			<v-text-field
				:label="$t('search')"
				min-width="180"
				append-inner-icon="$search"
				hide-details
				v-model="filter.search"
				@keydown.enter="onFilter"
			></v-text-field>
		</div>
		<div>
			<v-btn
				icon="$search"
				@click="onFilter"
			/>
		</div>
		<div>
			<v-btn
				color="accent"
				variant="text"
				icon="$reset"
				@click="reset"
			/>
		</div>
	</div>
	<v-sheet
		v-if="loading"
		:height="$vuetify.display.height -220"
		border
		rounded
	>
		<UtilLoading
			icon="mdi-fire"
			color="warning"
		/>
	</v-sheet>
	<v-sheet
		v-else-if="items.length > 0"
		:height="$vuetify.display.height -220"
		border
		rounded
		class="d-flex flex-row flex-wrap align-content-start ga-1 pa-1 overflow-y-auto"
	>
		<template v-for="c in items">
			<v-hover #="{props, isHovering}">
				<v-card
					:disabled
					density="compact"
					v-bind="props"
					width="233"
					:border="!isHovering"
					:elevation="isHovering ?  8 :  0"
					class="pa-2 cursor-pointer d-flex ga-1 flex-column"
					@click="selected(c)"
				>
					<div class="d-flex flex-row justify-space-between">
						<div class="d-flex flex-column">
							<v-badge
								inline
								floating
								offset-x="-2"
								class="text-caption text-capitalize"
								:content="useTimeAgo(c?.castDate).value"
							>
								<div class="text-caption text-primary font-weight-bold">
									{{ useDateFormat(c?.castDate, 'DD/MM/YY') }}
								</div>
							</v-badge>
							<pre>{{ c?.entryNumber }}</pre>
						</div>
						<v-avatar
							tile
							variant="elevated"
							color="primary"
						>{{ c?.remark }}
						</v-avatar>
					</div>
					<div class="text-body-2 d-flex flex-row align-center">
						<UtilMaterialView
							variant="flat"
							:code="c.materialCode"
							:level="c.netLevel"
							:actual-level="c.actualNetLevel"
						/>
						<v-spacer/>
						<v-chip
							v-if="isComplement(c)"
							size="small"
							variant="outlined"
							color="accent"
							label
						>ខ្វះសុទ្ធ
						</v-chip>
					</div>
					<div class="d-flex flex-row align-center justify-space-between text-body-2">
						<pre>ចំនួនគ្រឿង៖</pre>
						<v-progress-circular
							size="60"
							:width="6"
							:model-value="percent(c?.totalCut + c?.totalCut, c?.totalCount)"
							:color="colorPercent(percent(c?.totalCut + c?.totalBroken, c?.totalCount))"
						>
							<template #default>
								<div>{{ c?.totalCut + c?.totalBroken }}/ <b class="text-primary">{{ c?.totalCount }}</b>
								</div>
							</template>
						</v-progress-circular>
					</div>
					<div class="d-flex flex-row align-center justify-space-between text-body-2">
						<pre>កាត់បាត់៖</pre>
						<div class="text-error">{{ formattedWeight(c?.weightCutLoss) }}</div>
					</div>
					<v-divider class="mt-1"/>
					<v-card-actions class="ma-0 pa-0 text-body-2">
						<pre>ទម្ងន់កាត់៖</pre>
						<v-spacer/>
						<div class="font-weight-bold text-success">{{ formatNum(c?.weightJewelryCut) }}</div>
					</v-card-actions>
				</v-card>
			</v-hover>
		</template>
	</v-sheet>
	<v-sheet
		v-else-if="items.length === 0"
		:height="$vuetify.display.height -220"
		border
		rounded
	>
		<UtilEmpty/>
	</v-sheet>
	<UtilTablePagination
		deep
		:pagination
		v-model:items-per-page="itemsPerPage"
		v-model:current-page="currentPage"
		@updated="fetchData"
	/>
	<v-dialog
		v-model="dialog"
		width="auto"
		persistent
	>
		<component
			:is="component"
			v-bind="bind.prop"
			v-on="bind.event"
		/>
	</v-dialog>
</template>

<style scoped>

</style>