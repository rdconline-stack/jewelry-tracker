<script
	setup
	lang="ts"
>

const prop = defineProps<{
	items: any[];
	summary: any;
}>()
const selectedGroup = ref('CEO');
const selectedCustomer = ref();

const customers = useState<any[]>('customers');

const customerFilter = computed(() => {
	let list = customers.value;
	if (prop.summary) {
		list = list.filter((item: any) => prop.summary.customerIds.includes(item.id));
	}
	if (selectedGroup.value) {
		list = list.filter((item: any) => item.group === selectedGroup.value);
	}
	return list;
})

const countByGroup = (group: string) => {
	if (prop.items && prop.items.length > 0) {
		return prop.items.filter((item: any) => item.customerGroup == group).length
	}
	return prop.items.length
}
const countByCustomerId = (id: number) => {
	if (prop.items && prop.items.length > 0) {
		return prop.items.filter((item: any) => item.customerId == id).length
	}
	return prop.items.length
}
const itemsFilterByCustomerId = computed(() => prop.items.filter((item: any) => item.customerId == selectedCustomer.value))
</script>

<template>
	<div class="d-flex flex-row pa-2">
		<v-btn-toggle
			border
			divided
			mandatory
			v-model="selectedGroup"
			@update:model-value="selectedCustomer = null"
		>
			<v-btn
				color="primary"
				v-for="group in summary.customerGroups"
				:value="group"
			>
				<pre>{{ group }}</pre>
				<v-chip
					size="x-small"
					variant="tonal"
					class="font-weight-bold"
				>x{{ countByGroup(group) }}
				</v-chip>
			</v-btn>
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
			<v-slide-group-item
				selected-class="font-weight-bold"
				v-for="customer in customerFilter"
				:value="customer.id"
				v-slot="{ isSelected, toggle, selectedClass }"
			>
				<v-card
					border
					:class="['mr-1 d-flex flex-row align-center pa-2 text-body-2', selectedClass]"
					:color="isSelected ? 'green' : ''"
					@click="toggle"
				>
					<pre>{{ customer.name }}</pre>
					<v-chip size="small"> x{{ countByCustomerId(customer.id) }}</v-chip>
				</v-card>
			</v-slide-group-item>
		</v-slide-group>
	</v-sheet>
	<v-divider/>
	<JewelryUnfinishedTable
		:items="itemsFilterByCustomerId"
		:minus-height="310"
	/>
</template>

<style scoped>

</style>