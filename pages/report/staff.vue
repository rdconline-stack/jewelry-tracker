<script
	setup
	lang="ts"
>
import type {Header} from "~/types/type";

const headers: Header[] = [
	{
		title: $t('index'),
		key: 'index',
		sortable: false
	},
	{
		title: $t('jeweller'),
		key: 'jewellerId',
		sortable: false
	},
	{
		title: $t('total'),
		key: 'total',
		sortable: false,
		align: 'center',
		width: '150'
	},
];
const categories = await useEntryCategory().list();
const selectedCategories = ref(categories.value)
const headerComputed = computed(() => {
	if (selectedCategories.value && selectedCategories.value.length) {
		return [
			...headers,
			...(selectedCategories.value.map((c: any) => {
				return {
					title: c.title,
					key: c.id,
					sortable: false,
					align: 'center',
					width: '150'
				}
			}))
		];
	}
	return headers;
})

const colorWarn = (percent: number) => {
	if (percent < 1.5) {
		return 'success';
	} else if (percent < 3) {
		return 'primary';
	} else if (percent < 5) {
		return 'warning';
	} else {
		return 'red'
	}
};
const route = useRoute()
const filter = ref<any>({
	materialCodes: ['K', 'KW'],
	...route.query
});
watch(
	() => route.query,
	query => {
		filter.value = {
			...query,
			materialCodes: ['K', 'KW']
		};
		refresh();
	}
)
const {
	data,
	status,
	refresh
} = await useLazyAsyncData('reportJeweller', () => useReport().serviceJewellerLoss(filter.value));
const loading = ref<boolean>(false);
const staffDetail = (event: any, body: any) => {
	const jewelryIds: number[] = body.item.jewelryIds;
	if (jewelryIds && jewelryIds.length > 0) {
		navigateTo({
			name: 'report-jewelry',
			query: {
				jewelryIds: jewelryIds
			}
		})
	}
};
const itemsComputed = computed(() => {
	const items = (data.value || []);
	const cItems = items.map((it: any) => {
		const item = {
			...it,
			categoryMap: it.categories.reduce((acc: any, next: any) => {
				acc[next.categoryId] = next;
				return acc;
			}, {})
		};
		return {
			...item,
			totalWeightLoss: selectedCategories.value.reduce((acc: any, next: any) => {
				acc = acc + (item.categoryMap[next.id]?.totalWeightLoss || 0);
				return acc;
			}, 0),
			totalWeightRemaining: selectedCategories.value.reduce((acc: any, next: any) => {
				acc = acc + (item.categoryMap[next.id]?.totalWeightRemaining || 0);
				return acc;
			}, 0),
		}
	});
	return cItems;
});
</script >

<template >
	<ClientOnly >
		<Teleport to="#report-filter-tel">
			<div class="d-flex ga-5">
				<v-btn-toggle
					color="primary"
					rounded="3"
					divided
					group
					border
					multiple
					v-model="filter.materialCodes"
				>
					<LogicMaterialList #="{materials}">
						<v-btn
							v-for="mt in materials"
							:value="mt.code"
						>
							{{ mt.code }}
						</v-btn >
					</LogicMaterialList >
				</v-btn-toggle >
				<v-select
					v-model="selectedCategories"
					:items="categories"
					:label="$t('entryCategory')"
					multiple
					return-object
					variant="solo"
					hide-details
					density="comfortable"
				>
					<template v-slot:selection="{ item, index }">
						<v-chip v-if="index < 2">
							<span >{{ item.title }}</span >
						</v-chip >
						<span
							v-if="index === 2"
							class="text-grey text-caption align-self-center"
						>
							(+{{ selectedCategories.length - 2 }} others)
						</span >
					</template >
				</v-select >
			</div >
		</Teleport >
	</ClientOnly >
	<div class="d-flex flex-row overflow-x-hidden">
		<v-data-table-server
			:height="$vuetify.display.height - 280"
			fixed-header
			fixed-footer
			class="font-weight-bold flex-fill"
			hover
			:loading="loading"
			:headers="headerComputed"
			:items="itemsComputed"
			:items-length="itemsComputed.length"
			:items-per-page-text="$t('itemsPerPageText')"
			return-object
			@click:row.prevent="staffDetail"
		>
			<template #item.index="{index}">{{ index + 1 }}</template >
			<template #no-data>
				<UtilEmpty
					:title="$t('noData')"
				/>
			</template >
			<template #loading>
				<v-skeleton-loader type="list-item-two-line@2"></v-skeleton-loader >
			</template >
			<template #item.jewellerId="{value}">
				<LogicStaff
					:id="value"
					#="{avatarUrl, fullName}"
				>
					<v-card
						width="230"
						border
						elevation="0"
						class="pa-2 my-1 d-flex flex-row align-center justify-space-between"
					>
						<v-avatar size="40">
							<UtilImage
								:src="avatarUrl"
							/>
						</v-avatar >
						<div class="text-right flex-fill">{{ fullName }}</div >
					</v-card >
				</LogicStaff >
			</template >
			<template #item.totalCount="{value}">
				{{ value }}
			</template >
			<template #item.totalWeightRemaining="{value}">
				<div class="text-error">{{ value }}</div >
			</template >
			<template #item.totalWeightLoss="{value}">
				<div class="text-error">{{ value }}</div >
			</template >
			<template #item.averageLossNet="{value}">
				<div :class="`text-${colorWarn(value)}`"> {{ value }} %</div >
			</template >
			<template #tfoot>
				<tr >
					<td >hello</td >
					<td >hello</td >
					<td >hello</td >
					<td >hello</td >
					<td >hello</td >
					<td >hello</td >
				</tr >
			</template >
			<template
				#item.total="{item}"
			>
				<v-sheet
					width="150"
					class="d-flex text-center"
				>
					<v-sheet
						width="90"
						class="text-orange"
					>
						{{ formatWeight(item.totalWeightRemaining || 0) }}
					</v-sheet >
					<v-sheet
						width="60"
						class="text-red"
					>
						{{ formatWeight(item.totalWeightLoss || 0) }}
					</v-sheet >
				</v-sheet >
			</template >
			<template
				v-for="c in selectedCategories"
				#[`item.${c.id}`]="{item}"
			>
				<v-sheet
					width="150"
					class="d-flex text-center"
				>
					<v-sheet
						width="90"
						class="text-orange"
					>
						{{ formatWeight(item.categoryMap[c.id]?.totalWeightRemaining || 0) }}
					</v-sheet >
					<v-sheet
						width="60"
						class="text-red"
					>
						{{ formatWeight(item.categoryMap[c.id]?.totalWeightLoss || 0) }}<br >
						<span v-if="item.categoryMap[c.id]?.weightLossPercent">{{
								formatWeight(item.categoryMap[c.id]?.weightLossPercent || 0)
																			   }}%</span >
					</v-sheet >
				</v-sheet >
			</template >
			<template
				v-for="c in selectedCategories"
				#[`header.${c.id}`]="{column}"
			>
				<!--				{{ getCategoryData(item.categories, c.id) }} {{ c.id }}-->
				{{ column.title }}
				<v-sheet
					width="150"
					class="d-flex text-center"
				>
					<v-sheet
						width="90"
						class="text-orange"
					>{{ $t('remnant') }}
					</v-sheet >
					<v-sheet
						width="60"
						class="text-red"
					>{{ $t('loss') }}
					</v-sheet >
				</v-sheet >
			</template >
			<template #header.total="{column}">
				{{ column.title }}
				<v-sheet
					width="150"
					class="d-flex text-center"
				>
					<v-sheet
						width="90"
						class="text-orange"
					>{{ $t('remnant') }}
					</v-sheet >
					<v-sheet
						width="60"
						class="text-red"
					>{{ $t('loss') }}
					</v-sheet >
				</v-sheet >
			</template >
		</v-data-table-server >
	</div >
</template >

<style scoped>

</style >