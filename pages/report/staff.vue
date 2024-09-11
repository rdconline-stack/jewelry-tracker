<script
	setup
	lang="ts"
>
import type {Header} from "~/types/type";

const headers: Header[] = [
	{
		title: $t('jeweller'),
		key: 'jewellerId',
		sortable: false,
		fixed: true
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
const materialCodes = ref(['K', 'KW']);
const filter = ref<any>({
	...route.query,
	materialCode: materialCodes.value.join(',')
});
watch(
	() => route.query,
	query => {
		filter.value = {
			...query,
			materialCode: materialCodes.value.join(',')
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
			totalWeight: selectedCategories.value.reduce((acc: any, next: any) => {
				acc = acc + (item.categoryMap[next.id]?.totalWeight || 0);
				return acc;
			}, 0),
			totalWeightLoss: selectedCategories.value.reduce((acc: any, next: any) => {
				acc = acc + (item.categoryMap[next.id]?.totalWeightLoss || 0);
				return acc;
			}, 0),
			totalWeightRemaining: selectedCategories.value.reduce((acc: any, next: any) => {
				acc = acc + (item.categoryMap[next.id]?.totalWeightRemaining || 0);
				return acc;
			}, 0),
			weightLossPercent: (selectedCategories.value.reduce((acc: any, next: any) => {
				acc = acc + (item.categoryMap[next.id]?.totalWeightLoss || 0);
				return acc;
			}, 0) / selectedCategories.value.reduce((acc: any, next: any) => {
				acc = acc + (item.categoryMap[next.id]?.totalWeight || 0);
				return acc;
			}, 0) * 100),
		}
	});
	return cItems;
});
const getTotal = (prop: string, categoryId: number | null) => {
	if (!categoryId) {
		return itemsComputed.value.reduce((acc: number, next: any) => {
			return acc + next[prop];
		}, 0);
	}
	return itemsComputed.value.reduce((acc: number, next: any) => {
		const cat = next.categoryMap[categoryId] || {};
		return acc + (cat[prop] || 0);
	}, 0);
}
const getWeightHeadHtml = (title: string) => {
	return `
	<b>${title}</b>
	<div
		style="width: 150px"
		class="d-flex text-center"
		>
		<div
				style="width: 90px"
				class="text-orange"
		>
				${$t('remnant')}
		</div >
		<div
				style="width: 60px"
				class="text-red"
		>
				${$t('loss')}
		</div >
		</div >
	`;
}
const getWeightCellHtml = (remnant: number, loss: number, lossPercent: number) => {
	return `
	<div
		style="width: 150px"
		class="d-flex text-center"
		>
		<div
				style="width: 90px"
				class="text-orange"
		>
				${formatWeight(remnant || 0)}
		</div >
		<div
				style="width: 60px"
				class="text-red"
		>
				${formatWeight(loss || 0)}<br >
				${
		lossPercent ?
			`<span v-if="">${formatWeight(lossPercent)}%</span >` : ''
	}
		</div >
		</div >
	`;
}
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
					v-model="materialCodes"
				>
					<LogicMaterialList #="{materials}">
						<v-btn
							v-for="mt in <any[]>materials"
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
		<v-data-table
			:height="$vuetify.display.height - 280"
			:loading="loading"
			:headers="headerComputed"
			:items="itemsComputed"
			:items-per-page="itemsComputed.length"
			return-object
			@click:row.prevent="staffDetail"
			fixed-header
			:hide-default-footer="true"
			:disable-pagination="true"
			class="font-weight-bold flex-fill"
			hover
		>
			<template #no-data>
				<UtilEmpty
					:title="$t('noData')"
				/>
			</template >
			<template #loading>
				<v-skeleton-loader type="list-item-two-line@2"></v-skeleton-loader >
			</template >
			<template #item.jewellerId="{value, index}">
				<div class="d-flex align-center ga-1">
					<v-chip >{{ index + 1 }}</v-chip >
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
				</div >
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
				<tr class="bg-blue-lighten-4">
					<td ></td >
					<td
						align="center"
						v-html="getWeightCellHtml(
							getTotal('totalWeightRemaining', null),
							getTotal('totalWeightLoss', null),
							(
								getTotal('totalWeightLoss', null) /
								getTotal('totalWeight', null) * 100
							)
						)"
					>
					</td >
					<td
						v-for="c in selectedCategories"
						align="center"
						v-html="getWeightCellHtml(
							getTotal('totalWeightRemaining', c.id),
							getTotal('totalWeightLoss', c.id),
							getTotal('weightLossPercent', c.id)
							)"
					>
					</td >
				</tr >
			</template >
			<template
				#item.total="{item}"
			>
				<div
					v-html="getWeightCellHtml(item.totalWeightRemaining , item.totalWeightLoss, item.totalWeightLossPercent )"
				></div >
			</template >
			<template
				v-for="c in selectedCategories"
				#[`item.${c.id}`]="{item}"
			>
				<div
					v-html="getWeightCellHtml(item.categoryMap[c.id]?.totalWeightRemaining, item.categoryMap[c.id]?.totalWeightLoss, item.categoryMap[c.id]?.weightLossPercent)"
				></div >
			</template >
			<template
				v-for="c in selectedCategories"
				#[`header.${c.id}`]="{column}"
			>
				<div v-html="getWeightHeadHtml(column.title)"></div >
			</template >
			<template #header.total="{column}">
				<div v-html="getWeightHeadHtml(column.title)"></div >
			</template >
		</v-data-table >
	</div >
</template >

<style scoped>
.fixed-column {
	position: sticky;
	left: 0;
	background: white;
	z-index: 1;
}
</style >