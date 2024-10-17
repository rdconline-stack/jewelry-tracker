<script
	setup
	lang="ts"
>
import type {Header} from '~/types/type';
import {calculateDuration, type IntRange, netLevels} from "~/types/util";


const prop = defineProps<{
	selectedItems?: any[],
	isEdited?: boolean
}>();
const emit = defineEmits<{
	(e: 'selected', item: any): void
}>();
const headers = ref<Header[]>([
	{
		title: $t('index'),
		key: 'index',
		width: 20,
		sortable: false
	},
	{
		title: $t('deadline') + '⚠',
		key: 'deadline',
		sortable: true,
		align: 'start',
		width: 200
	},
	{
		title: $t('orderNumber'),
		key: 'orderNumber',
		sortable: false,
		align: 'start',
		width: 150
	},
	{
		title: $t('info'),
		key: 'info',
		sortable: false
	},
	{
		title: $t('customer'),
		key: 'customerId',
		sortable: false,
		width: 200
	},
	{
		title: $t('material'),
		key: 'material',
		sortable: false,
		align: 'center'
	},
	{
		title: $t('action'),
		key: 'action',
		sortable: false,
		align: 'end'
	}
])
const loading = ref(false);
const filter = ref<any>({
	isParentCode: null,
	materialCode: null,
	netLevel: null,
	search: null,
	isLocked: false
});
const materials = useState<any[]>('materials');
const levels = netLevels;
const serverItems = ref<any[]>();
const filterData = computed(() => {
	let filterItems = serverItems.value || [];
	if (filter.value.search) {
		filterItems = filterItems
			.filter(fi => {
				return fi.code
					.toLowerCase()
					.includes(filter.value.search.toLowerCase().toLocaleString().trim())
			});
	}
	if (filter.value.materialCode) {
		filterItems = filterItems.filter(fi => fi.materialCode === filter.value.materialCode);
	}
	if (filter.value.netLevel) {
		filterItems = filterItems.filter(fi => fi.netLevel === filter.value.netLevel);
	}
	if (filter.value.isParentCode) {
		filterItems = filterItems.filter(fi => !!(fi.parentCode));
	}
	return filterItems;
})
const totalMaterials = ref<{
	material: string,
	netLevel: IntRange<0, 100>,
	quantity: number;
}[]>([]);
const fetchItem = async () => {
	loading.value = true;
	const data = await useJewelry().listObtainableToCast(filter.value);
	if (data) {
		serverItems.value = data;
		const materialObj = serverItems.value?.reduce((obj, currentItem) => {
			const key = `${currentItem.materialCode}-${currentItem.netLevel}`;
			if (!obj[key]) {
				obj[key] = {
					material: currentItem.materialCode,
					netLevel: currentItem.netLevel,
					quantity: 0
				}
			}
			obj[key].quantity += 1;
			return obj;
		}, {});
		totalMaterials.value = Object.keys(materialObj).map(k => materialObj[k]);
	}
	loading.value = false
	
}

const warnDeadlineColor = (count: number) => {
	if (count > 5) {
		return 'text-red-darken-4'
	} else if (count > 3) {
		return 'text-warning'
	} else if (count > 2) {
		return 'text-amber-darken-3'
	} else if (count > -1) {
		return 'text-amber-darken-1'
	}
	return 'text-indigo'
}
const selectToUse = (item: any) => {
	emit('selected', item)
}
const disabled = (selected: any) => {
	if (prop.selectedItems && prop.selectedItems.length > 0) {
		return !!(
			prop.selectedItems.find((item: any) => (item.id == selected.id))
			|| prop.selectedItems[0].materialCode !== selected.materialCode
			|| prop.selectedItems[0].netLevel !== selected.netLevel
		);
	}
	return false
}
const clearFilter = () => {
	filter.value.search = null;
	filter.value.netLevel = null
	filter.value.materialCode = null
}

defineExpose({
	fetchItem
})

onMounted(async () => {
	await fetchItem();
})
</script >

<template >
	<v-data-table-virtual
		fixed-header
		width="auto"
		hover
		:headers="headers"
		:height="$vuetify.display.height - 208"
		:items="filterData"
		:loading="loading"
	>
		<template #top>
			<div class="pa-2 d-flex flex-row align-center ga-2">
				<v-sheet
					width="110"
					class="d-flex flex-row align-center text-error"
				>
					<v-checkbox
						v-model="filter.isParentCode"
						color="error"
						density="compact"
						hide-details
					/>
					គ្រឿងខ្វះ
					<v-icon icon="mdi-alert-decagram-outline"/>
				</v-sheet >
				<v-sheet width="220">
					<v-select
						prepend-inner-icon="mdi-water-opacity"
						variant="outlined"
						:label="$t('material')"
						density="comfortable"
						:items="materials"
						item-value="code"
						hide-details
						v-model="filter.materialCode"
						clearable
						:readonly="loading"
					></v-select >
				</v-sheet >
				<v-sheet width="150">
					<v-select
						suffix="%"
						variant="outlined"
						:label="$t('netLevel')"
						density="comfortable"
						:items="levels"
						hide-details
						v-model="filter.netLevel"
						clearable
						:readonly="loading"
					></v-select >
				</v-sheet >
				<v-text-field
					:placeholder="$t('search')"
					variant="outlined"
					density="comfortable"
					hide-details
					v-model.lazy="filter.search"
					clearable
					:readonly="loading"
				/>
				<v-btn
					:text="$t('clean')"
					variant="tonal"
					color="warning"
					append-icon="mdi-restart"
					@click="clearFilter"
				/>
			
			</div >
			<v-divider ></v-divider >
		</template >
		<template #no-data>
			<UtilEmpty
				:text="$t('notFound')"
			/>
		</template >
		<template #loading>
			<v-skeleton-loader type="list-item-three-line@2"></v-skeleton-loader >
		</template >
		<template #item.index="{index}">
			{{ index + 1 }}.
		</template >
		<template #item.deadline="{value}">
			
			<UtilDateView
				:class="warnDeadlineColor(calculateDuration(new Date(value),new Date()).days)"
				v-if="value"
				:date="value"
				format="DD/MM/YY"
				:show-day="true"
			/>
		</template >
		<template #item.orderNumber="{item}">
			<div >{{ item.orderNumber }}</div >
			<div
				class="font-weight-bold text-error mt-2"
				v-if="item.parentCode "
			>
				<v-icon icon="mdi-alert-decagram-outline"/>&nbsp; គ្រឿងខ្វះ
			</div >
		</template >
		<template #item.info="{item}">
			<UtilJewelryInformation
				class="my-2"
				:elevation="0"
				:width="300"
				:item
				:show-material="false"
				:dialog-image="true"
				:hide-weight="true"
			/>
		</template >
		<template #item.customerId="{value}">
			<LogicCustomer
				:id="value"
				#="{customerName, color,group}"
			>
				<div >
					<b :class="`text-${color}`">{{ group }}</b >
					<span >-{{ customerName }}</span >
				</div >
			</LogicCustomer >
		</template >
		<template #item.material="{item}">
			<UtilMaterialView
				:level="item.netLevel"
				:code="item.materialCode"
				:actual-level="item.actualNetLevel"
			/>
		</template >
		<template #item.action="{item}">
			<v-btn
				:elevation="disabled(item) ? 0 : 3"
				:variant="disabled(item) ? 'tonal' : 'elevated'"
				:disabled="disabled(item)"
				:text="disabled(item) ? $t('picked') : $t('pick')"
				@click="selectToUse(item)"
			/>
		</template >
		<template #bottom>
			<div class="pa-3 d-flex flex-row align-center bg-indigo-lighten-5">
				<div
					v-for="total in totalMaterials"
					class="d-flex flex-row align-center overflow-x-hidden"
				>
					<UtilMaterialView
						size="small"
						:code="total.material"
						:level="total.netLevel"
					/>
					<b >x{{ total.quantity }}</b > &nbsp;|&nbsp;
				</div >
			</div >
		</template >
	</v-data-table-virtual >
</template >

<style scoped>

</style >