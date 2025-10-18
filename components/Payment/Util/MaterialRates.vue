<script
	setup
	lang="ts"
>
const prop = defineProps<{
	material: any
}>()
const emit = defineEmits<{
	(e: 'close', res: any): void;
}>()
const title = ref($t('set') + $t('exchangeRateMaterial'));
const icon = ref('autorenew');
const materialMap = useState<any>('materialMap', () => {
	return {}
});
const payload = ref({
	id: null,
	ask: null,
	bid: null,
	code: null,
})
const form = ref(null);
const loading = ref(false);
const response = ref(null);
const submitUpdate = async () => {
	const {valid} = await form.value.validate();
	let isChange: boolean = false;
	Object.keys(payload.value).forEach((key) => {
		if (payload.value[key] !== prop.material[key]) {
			isChange = true;
		}
	})
	if (valid && isChange) {
		loading.value = true;
		response.value = await useMaterial().updateExchangeRate(payload.value);
		loading.value = false;
		if (response.value) fetchList()
	}
}

const itemsPerPage = ref(25);
const currentPage = ref(1);

const loadingList = ref(false);
const items = ref<any[]>([]);
const headers = ref<readonly any[]>([
	{
		title: $t('ask') + '(ASK)' + '↗',
		key: 'ask',
		sortable: false,
		width: 150
	},
	{
		title: $t('bid') + '(BID)' + '↙',
		key: 'bid',
		align: 'end',
		sortable: false,
		width: 150
	},
	{
		title: $t('updatedBy'),
		key: 'createdBy',
		align: 'center',
		width: 300,
		sortable: false,
	}
]);

const fetchList = async () => {
	loadingList.value = true;
	const data = await useMaterial().listExchangeHistory(payload.value?.code);
	if (data) items.value = data;
	items.value = Array.from(items.value).reverse();
	loadingList.value = false
}
const transactionValue = (index: number): number => {
	const exactIndex = index + Number((currentPage.value - 1) * itemsPerPage.value);
	const currentValueIndex = items.value[exactIndex]?.ask;
	const prevValueIndex = items.value[exactIndex + 1]?.ask;
	if (!prevValueIndex || !currentValueIndex) return;
	return Number(currentValueIndex - prevValueIndex);
}

watch(() => payload.value.code, (newValue) => {
	if (newValue) fetchList()
})
onBeforeMount(() => {
	Object.keys(payload.value).forEach((key) => {
		payload.value[key] = prop.material[key];
	})
})
</script>

<template>
	<UtilDialogCard
		:title
		:icon
		@close="emit('close', response)"
	>
		<template #header>
			<v-chip
				:color="materialMap[payload.code].color"
				variant="elevated"
				label
				class="font-weight-bold"
			>{{ materialMap[payload.code].title }}
			</v-chip>
		</template>
		<v-sheet
			border
			rounded
		>
			<v-data-table
				hover
				density="compact"
				:items
				:loading="loadingList"
				:headers
				height="500"
				fixed-header
				class="text-body-2"
				:items-per-page-text="$t('itemsPerPageText')"
				v-model:page="currentPage"
				v-model:items-per-page="itemsPerPage"
			>
				<template #top>
					<v-form ref="form">
						<div class="d-flex flex-row align-start pb-1 pa-3 ga-2">
							<v-text-field
								min-width="160"
								max-width="160"
								:label="$t('ask') +'(ASK)'"
								active
								autofocus
								reverse
								type="number"
								hide-spin-buttons
								prepend-inner-icon="mdi-arrow-top-right-thin-circle-outline"
								v-model="payload.ask"
								:rules="[
									v=> needInputField(v),
									v => cannotSmallerThan(v, 0)
								]"
								@focusin="$event.target.select()"
							/>
							<v-text-field
								min-width="160"
								max-width="160"
								:label="$t('bid') +'(BID)'"
								active
								reverse
								type="number"
								hide-spin-buttons
								prepend-inner-icon="mdi-arrow-bottom-left-thin-circle-outline"
								v-model="payload.bid"
								:rules="[
									v=> needInputField(v),
									v => cannotSmallerThan(v, 0)
								]"
								@focusin="$event.target.select()"
							/>
							<div class="pt-1">
								<v-btn
									text="update"
									:loading
									@click="submitUpdate"
								></v-btn>
							</div>
						</div>
					</v-form>
					<v-divider/>
				</template>
				<template #no-data>
					<UtilEmpty/>
				</template>
				<template #loading>
					<UtilLoading/>
				</template>
				<template #item.createdBy="{item}">
					<div class="d-flex flex-row justify-center">
						<UtilUserCreatedByProfile
							size="small"
							:item="item.createdByProfile"
							:date="item.createdAt"
							show-time-ago
						/>
					</div>
				</template>
				<template #item.ask="{value, index}">
					<v-badge color="transparent">
						<template #default>
							<v-chip
								variant="text"
								label
								color="primary"
							>{{ formatNum(value) }}
							</v-chip>
						</template>
						<template #badge>
							<v-chip
								v-if="Math.abs(transactionValue(index))>0"
								size="x-small"
								variant="flat"
								:color="transactionValue(index)> 0 ? 'success':'error'"
							>
								{{ formatNum(transactionValue(index), 'standard', 0, true) }}
							</v-chip>
						</template>
					</v-badge>
				</template>
			</v-data-table>
		</v-sheet>
	</UtilDialogCard>
</template>

<style scoped>

</style>