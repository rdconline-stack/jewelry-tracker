<script
	setup
	lang="ts"
>
import {useThrottleFn} from "@vueuse/core";
import type {Header} from "~/types/type";

const route = useRoute();
const {currentRoute} = useRouter();

const filter = ref<any>(
	{
		search: null,
	}
);

const height = ref(255);

const loading = ref<boolean>(false);

const fetchData = async () => {
	loading.value = true;
	setTimeout(() => {
		loading.value = false
	}, 1200)
}
const throttleFilter = useThrottleFn(fetchData, 3640);
watch(
	() => route.query || currentRoute.value.name === 'report-loss',
	async query => {
		filter.value = await {...filter.value, ...query};
		await fetchData();
	}
)
const headers = ref<Header[]>([
	{
		title: $t('index'),
		key: 'index',
		sortable: false,
	},
	{
		title: $t('action'),
		key: 'entryCategoryId'
	},
	{
		title: $t('entry'),
		key: 'entryNumber'
	},
	{
		title: $t('jewelry'),
		key: 'jewelryCode'
	},
	{
		title: $t('jeweller'),
		key: 'jewellerIds'
	},
	{
		title: $t('weight') + $t('jeweller'),
		key: 'weightJeweller'
	},
	{
		title: $t('weight') + $t('return'),
		key: 'weightUpdate'
	},
	{
		title: $t('weight') + $t('addStone'),
		key: 'weightAddedStone'
	},
	{
		title: $t('weight') + $t('remainingStone'),
		key: 'weightRemainingStone'
	},
	{
		title: $t('weight') + $t('averageDebris'),
		key: 'averageDebris'
	},
	{
		title: $t('weight') + $t('averageLoss'),
		key: 'averageLoss'
	}
])

const items = ref<any[]>([
	{
		index: 1,
		entryCategoryId: 1,
		entryNumber: 'ENT21478',
		jewelryCode: 'RMN-3289-X023',
		grade: 'A1',
		jewellerIds: [32, 23],
		weightJeweller: 1236.7,
		weightUpdate: 1123.23,
		weightAddedStone: 0,
		weightRemainingStone: 0,
		averageDebris: 12,
		averageLoss: 6,
	},
	{
		index: 2,
		entryCategoryId: 2,
		entryNumber: 'ENT21478',
		jewelryCode: 'RMN-3289-X023',
		grade: 'A1',
		jewellerIds: [32, 23],
		weightJeweller: 1236.7,
		weightUpdate: 1123.23,
		weightAddedStone: 0,
		weightRemainingStone: 0,
		averageDebris: 12,
		averageLoss: 6,
	}, {
		index: 3,
		entryCategoryId: 2,
		entryNumber: 'ENT21479',
		jewelryCode: 'RMN-3289-X023',
		grade: 'B2',
		jewellerIds: [32, 23],
		weightJeweller: 1236.7,
		weightUpdate: 1123.23,
		weightAddedStone: 0,
		weightRemainingStone: 0,
		averageDebris: 12,
		averageLoss: 6,
	}
])
</script>

<template>
	<client-only>
		<teleport to="#report-detail">
			<dev-only>
				<div class="d-flex flex-row ga-1 align-center">
					<v-responsive
						min-width="200"
					>
						<v-text-field
							:loading
							density="comfortable"
							variant="outlined"
							append-inner-icon="mdi-magnify"
							:placeholder="$t('search')"
							v-model="filter.search"
							hide-details
							@update:model-value="throttleFilter"
						/>
					</v-responsive>
					<v-btn
						variant="text"
						icon="mdi-sort-variant"
					/>
				</div>
			</dev-only>
		</teleport>
	</client-only>
	<dev-only>
		<v-data-table-server
			:headers
			:loading
			:items
			:height="$vuetify.display.height - height"
			:items-length="items.length"
		>
			<template #item.jewelryCode="{value, item}">
				<div class="font-weight-bold text-indigo-accent-4">{{ value }}</div>
				{{ item.grade }}
			</template>
			<template #footer.prepend>
				{{ filter }}
			</template>
		</v-data-table-server>
	</dev-only>
</template>

<style scoped>

</style>