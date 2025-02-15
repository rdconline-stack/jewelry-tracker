<script
	setup
	lang="ts"
>

import {netLevels} from "~/types/util";

const loading = defineModel<boolean>('loading', {
	default: false
})
const emit = defineEmits(['search']);
const jewelryTypes = useJewelry().types;
const categories = ref<any[]>([]);
const materials = ref<any[]>([]);
const customerGroups = ref<any[]>([]);
const levels = netLevels;
const serverFilter = ref<any>({
	isManufacturing: null,
	search: null,
	materialCode: null,
	netLevel: null,
	customerGroup: null,
	isFinished: false,
	isLocked: false,
	stage: null,
	limit: 10,
	orderNumber: null
});
const keyEnter = ref<boolean>(false);
const searchType = ref<'order' | 'jewelry'>('jewelry');
const searchValue = ref(null)
const onSearch = (event: string | 'keyEnter' | 'button' | 'debounce' = 'debounce') => {
	if (searchType.value === 'order') {
		serverFilter.value.orderNumber = searchValue.value;
		serverFilter.value.search = null;
	}
	if (searchType.value === 'jewelry') {
		serverFilter.value.orderNumber = null;
		serverFilter.value.search = searchValue.value;
	}
	if (keyEnter.value === true) {
		return;
	}
	if (event === 'keyEnter') {
		keyEnter.value = true;
		emit('search', toRaw(serverFilter.value));
		setTimeout(() => keyEnter.value = false, 1600);
		return;
	}
	emit('search', toRaw(serverFilter.value));
}

onMounted(async () => {
	categories.value = (await useJewelry().categories()).value;
	materials.value = (await useMaterial().list()).value;
	customerGroups.value = (await useCustomer().groupList()).value;
})
</script>

<template>
	<v-sheet class="d-flex flex-row align-center ga-2 pa-3">
		<v-sheet width="170">
			<v-select
				variant="outlined"
				:label="$t('jewelryType')"
				chips
				hide-details
				density="comfortable"
				:items="jewelryTypes"
				item-title="title"
				item-value="value"
				clearable
				v-model="serverFilter.isManufacturing"
				class="text-caption font-weight-bold"
			>
			</v-select>
		</v-sheet>
		<v-sheet width="210">
			<v-select
				variant="outlined"
				:label="$t('category')"
				chips
				hide-details
				density="comfortable"
				:items="categories"
				item-title="title"
				item-value="id"
				v-model="serverFilter.categoryId"
				class="text-caption font-weight-bold"
				clearable
			>
			
			</v-select>
		</v-sheet>
		<v-sheet width="135">
			<v-select
				hide-details
				variant="outlined"
				density="comfortable"
				:label="$t('material')"
				:items="materials"
				item-title="name"
				item-value="code"
				v-model="serverFilter.materialCode"
				clearable
				chips
			>
				<template #chip="{item}">
					<v-chip>{{ item.value }}</v-chip>
				</template>
			</v-select>
		</v-sheet>
		<v-sheet width="125">
			<v-select
				variant="outlined"
				density="comfortable"
				clearable
				:items="levels"
				:label="$t('netLevel')"
				v-model="serverFilter.netLevel"
				hide-details
			>
			</v-select>
		</v-sheet>
		<!--		<v-sheet width="170">-->
		<!--			<v-select-->
		<!--				hide-details-->
		<!--				variant="outlined"-->
		<!--				density="comfortable"-->
		<!--				:label="$t('customerGroup')"-->
		<!--				:items="customerGroups"-->
		<!--				item-title="code"-->
		<!--				item-value="code"-->
		<!--				v-model="serverFilter.customerGroup"-->
		<!--				clearable-->
		<!--			>-->
		<!--				<template #chip="{item}">-->
		<!--					<v-chip-->
		<!--						class="font-weight-bold"-->
		<!--						:color="item.raw.color"-->
		<!--					>-->
		<!--						{{ item.value }}-->
		<!--					</v-chip >-->
		<!--				</template >-->
		<!--				<template #item="{item, props}">-->
		<!--					<v-list-item-->
		<!--						v-bind="props"-->
		<!--						:class="`text-${item.raw.color}`"-->
		<!--					></v-list-item >-->
		<!--				</template >-->
		<!--			</v-select >-->
		<!--		</v-sheet >-->
		<v-sheet width="200">
			<LogicStages #="{stages}">
				<v-select
					hide-details
					variant="outlined"
					density="comfortable"
					:label="$t('stage')"
					:items="stages"
					v-model="serverFilter.stage"
					clearable
				>
					<template #chip="{item}">
						<v-chip
							class="font-weight-bold"
							:color="item.raw.color"
						>
							{{ $t(item.value) }}
						</v-chip>
					</template>
					<template #item="{item, props}">
						<v-list-item
							v-bind="props"
							:class="`text-${item.raw.color}`"
							:title="$t(item.value)"
						></v-list-item>
					</template>
				</v-select>
			</LogicStages>
		</v-sheet>
		<!--		<v-sheet width="200">-->
		<!--			<v-text-field-->
		<!--				variant="outlined"-->
		<!--				:label="$t('search')"-->
		<!--				placeholder="Code,....."-->
		<!--				hide-details-->
		<!--				density="comfortable"-->
		<!--				v-model.lazy="serverFilter.search"-->
		<!--				@keydown.enter="onSearch('keyEnter')"-->
		<!--				@update:model-value="debounceSearch"-->
		<!--				@focusin="$event.target.select()"-->
		<!--			>-->
		<!--			</v-text-field >-->
		<!--		</v-sheet >-->
		<v-sheet width="200">
			<UtilMultiSearch
				v-model:type="searchType"
				v-model:value="searchValue"
				@keydown:enter="onSearch('keyEnter')"
			/>
		</v-sheet>
		<v-btn
			variant="flat"
			icon="mdi-magnify"
			:disabled="loading"
			:loading="loading"
			@click.exact="onSearch"
		>
		</v-btn>
	</v-sheet>
</template>
