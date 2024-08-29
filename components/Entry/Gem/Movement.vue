<script
	setup
	lang="ts"
>

import type {Header} from "~/types/type";
import type {CountedItem} from "~/types/gem";

const prop = defineProps<{
	items: any[]
}>()
const groupValue = ref<'stoneType' | 'resource' | 'shape' | 'ungroup' | 'jewelry' | 'isRemaining'>('ungroup');
const total = computed(() => {
	const itemList = prop.items;
	let quantityGive: number = 0;
	let weightCt: number = 0;
	let weightL: number = 0;
	itemList.forEach(e => {
		if (!e.isDeleted) {
			quantityGive += parseInt(String(e.countedQuantity));
			weightCt += parseFloat(String(e.countedWeightCT))
			weightL += parseFloat(String(e.countedWeightL))
		}
	});
	return {
		quantityGive,
		weightCt,
		weightL
	}
})
const headers = ref<Header[]>([
	{
		title: $t('index'),
		key: 'index',
		sortable: false,
		width: 20
	},
	{
		title: $t('status'),
		key: 'isRemaining'
	},
	{
		title: $t('photo'),
		key: 'photoUrl',
		sortable: false
	},
	{
		title: $t('resource'),
		key: 'resource',
		sortable: true,
		value: (e: CountedItem) => $t(e.resource || '')
	},
	{
		title: $t('shape'),
		key: 'shape',
		sortable: true
	},
	{
		title: $t('type') + $t('stone'),
		key: 'stoneTypeId',
		sortable: true
	},
	{
		title: $t('length'),
		key: 'length',
		sortable: false,
		width: 100
	},
	{
		title: $t('weight') + $t('setToJeweler'),
		key: 'weight',
		align: 'end',
		sortable: false,
	},
	{
		title: $t('quantity') + $t('setToJeweler'),
		key: 'countedQuantity',
		sortable: false,
		align: 'end',
	},
	{
		title: '',
		key: 'action',
		align: 'end',
		sortable: false
	}
]);
const headerComputed = computed(() => {
	if (groupValue.value === 'ungroup') {
		return headers.value
	}
	return headers.value.filter(e => e.key !== 'index')
})
const groupBy = computed(() => {
	switch (groupValue.value) {
		case "jewelry":
			return [{
				key: 'jewelryCode',
				sort: 'asc'
			}]
		case "resource":
			return [{
				key: 'resource',
				sort: 'asc'
			}]
		case "shape":
			return [{
				key: 'shape',
				sort: 'asc'
			}]
		case "stoneType":
			return [{
				key: 'stoneTypeId',
				sort: 'asc'
			}]
		case "isRemaining":
			return [{key: 'isRemaining'}]
		case "ungroup":
			return undefined
	}
});
const loading = ref(false);
const shapeMap = useState<any>('shapeMap');
const stoneMap = useState<any>('stoneMap');
const colorRow = (row: any) =>
	row.item.isDeleted
		? {
			class: 'bg-red-lighten-5',
		} : '';
</script>

<template>
	<v-data-table-virtual
		hover
		class="border border-dashed rounded border-indigo text-caption font-weight-bold"
		fixed-footer
		fixed-header
		:height="$vuetify.display.height - 210"
		:group-by="groupBy"
		:items
		:headers="headerComputed"
		:loading
		:row-props="colorRow"
	>
		<template #top>
			<div class="d-flex flex-row align-center pa-1">
				<v-btn-toggle
					variant="flat"
					mandatory
					border
					v-model="groupValue"
					divided
				>
					<v-btn
						value="ungroup"
						color="success"
					>ungroup
					</v-btn>
					<v-btn
						prepend-icon="mdi-ring"
						class="font-weight-bold"
						value="jewelry"
						color="indigo"
					>{{ $t('jewelry') }}
					</v-btn>
					<v-btn
						prepend-icon="mdi-call-made"
						value="resource"
					>{{ $t('resource') }}
					</v-btn>
					<v-btn
						prepend-icon="mdi-diamond"
						value="stoneType"
					>{{ $t('stoneType') }}
					</v-btn>
					<v-btn
						prepend-icon="mdi-shape-outline"
						value="shape"
					>{{ $t('shape') }}
					</v-btn>
					<v-btn
						prepend-icon="mdi-format-vertical-align-center"
						value="isRemaining"
					>{{ $t('status') }}
					</v-btn>
				</v-btn-toggle>
			</div>
			<v-divider class="border-dashed"/>
		</template>
		<template #bottom>
			<v-divider class="border-dashed"/>
			<div class="pa-3 d-flex flex-row justify-space-between text-body-2">
				<div>{{ $t('total') }}៖</div>
				<div class="d-flex flex-row ga-2">
					<section>{{ $t('weight') + $t('give') }}៖ <b>{{ formatNumber(total.weightCt) }}</b>
						ct ≈
						<b class="text-indigo-accent-4">{{ formatNumber(total.weightL) }}</b>
						L
					</section>
					,
					<section>{{ $t('quantity') + $t('give') }}៖
						<b class="text-indigo-accent-4">{{ total.quantityGive }}</b> p
					</section>
				</div>
			</div>
		</template>
		<template #no-data>
			<UtilEmpty/>
		</template>
		<template v-slot:group-header="{ item, columns, toggleGroup, isGroupOpen }">
			<tr v-if="groupValue">
				<td :colspan="columns.length">
					<div class="d-flex flex-row align-center ga-2">
						<VBtn
							:icon="isGroupOpen(item) ? '$expand' : '$next'"
							size="small"
							variant="text"
							@click="toggleGroup(item)"
						></VBtn>
						<div
							v-if="groupValue==='jewelry'"
							class="font-weight-bold"
						>
							{{ item.value }}
						</div>
						<div
							v-if="groupValue ==='resource'"
							class="font-weight-bold"
						>
							{{ $t(item.value) }}
						</div>
						<div v-if="groupValue==='stoneType'">
							{{ stoneMap[item.value].name }}
						</div>
						<template
							v-if="groupValue==='shape'"
						
						>
							<UtilImage
								:cover="false"
								:height="50"
								:width="50"
								:src="shapeMap[item.value].avatarUrl || ''"
								:border="false"
							/>
							<div class="font-weight-bold text-uppercase">{{ item.value }}</div>
						</template>
						<template v-if="groupValue==='isRemaining'">
							<v-chip
								variant="tonal"
								color="error"
								class="font-weight-bold"
								v-if="item.value"
								:text="$t('return')"
								rounded
								prepend-icon="mdi-arrow-down"
							></v-chip>
							<v-chip
								variant="tonal"
								color="success"
								class="font-weight-bold"
								v-if="!item.value"
								:text="$t('give')"
								rounded
								prepend-icon="mdi-arrow-up"
							></v-chip>
						</template>
					</div>
				</td>
			</tr>
		</template>
		<template #item.index="{index}">
			{{ index + 1 }}.
		</template>
		<template #item.isRemaining="{value}">
			<v-chip
				variant="text"
				color="error"
				class="font-weight-bold"
				v-if="value"
				:text="$t('return')"
				rounded
				prepend-icon="mdi-arrow-down"
			></v-chip>
			<v-chip
				variant="text"
				color="success"
				class="font-weight-bold"
				v-if="!value"
				:text="$t('give')"
				rounded
				prepend-icon="mdi-arrow-up"
			></v-chip>
		</template>
		<template #item.photoUrl="{value}">
			<UtilImage
				:src="value || ''"
				:height="70"
				:width="70"
				:dialog="true"
			/>
		</template>
		<template #item.shape="{value}">
			<UtilImage
				:height="50"
				:width="50"
				:border="false"
				:src="value ? shapeMap[value].avatarUrl : ''"
			/>
		</template>
		<template #item.stoneTypeId="{value}">
			<v-chip
				class="font-weight-bold"
				v-if="value"
			>{{ value ? stoneMap[value].name : '' }}
			</v-chip>
		</template>
		<template #item.length="{item}">
			<b>{{ item.length }} mm</b> x {{ item.width }}
		</template>
		<template #item.weight="{item}">
			<div>
				{{ item.countedWeightCT }} ct ≈
				<v-chip
					size="small"
					class="font-weight-bold"
				>{{ item.countedWeightL }} L
				</v-chip>
			</div>
		</template>
		<template #item.countedQuantity="{value}">
			<div><b>{{ value }}</b> p</div>
		</template>
		<template #item.action="{item}">
			<v-btn
				variant="text"
				density="comfortable"
				size="small"
				icon="mdi-delete"
				v-if="!item.isDeleted"
			/>
			<template v-if="item.isDeleted">
				<span class="text-error text-caption">
					{{ $t('deleted') }}
				</span>
			</template>
		</template>
	</v-data-table-virtual>
</template>

<style scoped>

</style>