<script
	setup
	lang="ts"
>

const {back} = useRouter()
const {
	data,
	status,
} = await useLazyAsyncData('unfinishedJw', () => useJewelry().unfinished({
	onlyMe: false,
	orderBy: 'created_at',
	orderDir: 'desc',
}));
const jwCategories = useState<any[]>('jewelryCategories', () => {
	return []
});

const itemsWithParent = computed(() => {
	return (data.value.records || []).map((item: any) => {
		const parentCategory = jwCategories.value.find((cat: any) => cat.id == item.categoryId);
		return {
			categoryParentId: parentCategory?.parentId ?? item.categoryId,
			...item,
		}
	});
})
const items = computed(() => {
	let result = itemsWithParent.value;
	if (result && result.length) {
		return result.filter((item: any) => item.isManufacturing == true);
	}
	return result
})
const selectedGroup = ref('CEO');
const selectedCustomer = ref();

const customers = useState<any[]>('customers');

const customerFilter = computed(() => {
	let list = customers.value;
	const summary = data.value.summary;
	if (summary && list && list.length > 0) {
		list = list.filter((item: any) => summary.customerIds.includes(item.id));
		if (selectedGroup.value) {
			list = list.filter((item: any) => item.group === selectedGroup.value);
		}
	}
	return list;
})

const countByGroup = (group: string) => {
	if (items.value && items.value.length > 0) {
		return items.value.filter((item: any) => item.customerGroup == group).length
	}
	return items.value.length
}
const countByCustomerId = (id: number) => {
	if (items.value && items.value.length > 0) {
		return items.value.filter((item: any) => item.customerId == id).length
	}
	return items.value.length
}
const itemsFilterByCustomerId = computed(() => items.value.filter((item: any) => item.customerId == selectedCustomer.value))
</script>

<template>
	<v-toolbar density="compact">
		<template #prepend>
			<v-btn
				prepend-icon="mdi-arrow-left-circle"
				color="primary"
				class="font-weight-bold"
				:text="$t('back')"
				rounded
				variant="tonal"
				@click="back"
			/>
		</template>
		<template #title>
			<h5>តាមដានគ្រឿងអតិថិជន</h5>
		</template>
	</v-toolbar>
	<div v-if="status == 'pending'">
		<UtilLoading/>
	</div>
	<div v-if="status == 'success'">
		<div class="d-flex flex-row pa-2">
			<v-btn-toggle
				border
				divided
				mandatory
				v-model="selectedGroup"
				@update:model-value="selectedCustomer = null"
			>
				<template v-for="group in data.summary.customerGroups">
					<v-btn
						color="primary"
						:value="group"
						v-if="countByGroup(group) > 0"
					>
						<pre>{{ group }}</pre>
						<v-chip
							size="x-small"
							variant="tonal"
							class="font-weight-bold"
						>x{{ countByGroup(group) }}
						</v-chip>
					</v-btn>
				</template>
			</v-btn-toggle>
		</div>
		<v-divider/>
		<v-sheet
			class="pa-2 overflow-x-auto"
		>
			<v-slide-group
				v-if="selectedGroup"
				border
				divided
				mandatory
				v-model="selectedCustomer"
			>
				<template v-for="customer in customerFilter">
					<v-slide-group-item
						v-if="countByCustomerId(customer.id) > 0"
						selected-class="font-weight-bold"
						:value="customer.id"
						v-slot="{ isSelected, toggle, selectedClass }"
					>
						<v-card
							border
							:class="['mr-1 d-flex flex-row align-center pa-2 text-body-2', selectedClass]"
							:color="isSelected ? 'green' : ''"
							@click="toggle"
						>
							<pre class="font-weight-bold">{{ customer.name }}</pre>
							<v-chip size="small"> x{{ countByCustomerId(customer.id) }}</v-chip>
						</v-card>
					</v-slide-group-item>
				</template>
			</v-slide-group>
		</v-sheet>
		<v-divider/>
		<JewelryUnfinishedTable
			:items="itemsFilterByCustomerId"
			:summary="data.summary"
			:minus-height="285"
		/>
	</div>
</template>

<style scoped>

</style>