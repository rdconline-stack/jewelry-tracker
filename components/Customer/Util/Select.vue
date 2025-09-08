<script
	setup
	lang="ts"
>

const prop = defineProps({
	filterGroups: {
		type: Array<string>,
		default: []
	},
	
	filterCustomerIds: {
		type: Array<string>,
		default: []
	},
	readonly: {
		type: Boolean,
		default: false
	},
	paymentStatus: {
		type: Boolean,
		default: false
	},
	hideDetails: {
		type: Boolean,
		default: false
	}
})
const groupValue = defineModel('group', {
	default: null,
	required: true
})
const customerId = defineModel('customerId', {
	default: null, required: true
})
const dialog = ref(false);

const groups = computed(() => {
	const defaults = useState<any[]>('customerGroups', () => {
		return []
	});
	if (prop.filterGroups && prop.filterGroups.length > 0) {
		return defaults.value.filter(v => prop.filterGroups.includes(v.code))
	}
	
	return defaults.value
})
const customerGroupMap = useState<any>('customerGroupMap', () => {
	return {}
});
const groupFilter = ref('all');

const paymentStatusMap = computed(() => {
	type PaymentStatus = {
		title: string,
		value: string,
		icon: string,
		color: string,
	}
	let map: Record<string, PaymentStatus> = {};
	const statues: Array<PaymentStatus> = [
		{
			title: 'ជំពាក់ច្រើនខ្លាំង',
			value: 'critical',
			icon: 'mdi-alert-remove-outline',
			color: 'error'
		},
		{
			title: 'ជំពាក់មធ្យម',
			icon: 'mdi-alert-outline',
			value: 'warning',
			color: 'accent'
		},
		{
			title: '',
			icon: '',
			value: 'normal',
			color: ''
		}
	]
	statues.forEach(st => {
		map[st.value] = st;
	})
	return map;
})
const search = ref();
const map = ref<any>({})
const customers = computed(() => {
	const customersState = useState<any[]>('customers', () => []);
	let filterCustomers: any[] = customersState.value;
	if (prop.filterCustomerIds && prop.filterCustomerIds.length > 0) filterCustomers.filter(customer => prop.filterCustomerIds.includes(customer.id))
	if (groupFilter.value != 'all') {
		filterCustomers = filterCustomers.filter((customer) => customer.group === groupFilter.value);
		groupValue.value = groupFilter.value;
	}
	if (search.value) {
		const query = search.value.toLowerCase();
		filterCustomers = filterCustomers.filter((customer) =>
			[customer.name, customer.phone].some(field =>
				field?.toLowerCase().includes(query)
			)
		);
	}
	filterCustomers = filterCustomers.sort((a, b) => a.name.localeCompare(b.name));
	return filterCustomers;
});
const customerLabel = computed(() => {
	groupValue.value = map.value[customerId.value]?.group;
	return map.value[customerId.value]?.name;
})

const activeCustomer = () => {
	search.value = '';
	if (groupValue.value) groupFilter.value = groupValue.value;
	else groupFilter.value = 'all';
	dialog.value = true;
};
const selectCustomer = (obj: any) => {
	if (groupFilter.value == 'all') groupValue.value = null;
	customerId.value = obj.id;
	dialog.value = false
}
const clearCustomer = () => {
	customerId.value = null;
}
watchEffect(() => {
	map.value = {};
	customers.value.forEach(cat => {
		if (cat.id) {
			map.value[cat.id] = cat;
		}
	});
});
</script>

<template>
	<v-row
		dense
	>
		<v-col cols="6">
			<v-select
				min-width="100"
				:items="groups"
				item-title="code"
				item-value="code"
				hide-selected
				:hide-details="hideDetails"
				clearable
				:readonly
				:label="$t('group')"
				v-model="groupValue"
				@update:model-value="customerId = null"
			>
				<template #selection="{item}">
					<div
						class="text-body-2"
						:class="`font-weight-bold text-${item.raw.color}`"
					>{{ item.title }}
					</div>
				</template>
				<template #item="{props, item}">
					<v-hover #default="{props:hover, isHovering}">
						<v-list-item v-bind="{...props, ...hover}">
							<template #title>
								<div
									class="text-body-2"
									:class="[`text-${item.raw.color}`, {'font-weight-bold  text-decoration-underline': isHovering}]"
								>{{ item.title }}
								</div>
							</template>
						</v-list-item>
					</v-hover>
				</template>
			</v-select>
		</v-col>
		<v-col cols="6">
			<v-text-field
				min-width="150"
				class="cursor-pointer"
				readonly
				:label="$t('customer')"
				:model-value="customerLabel"
				:hide-details="hideDetails"
				:clearable="!readonly"
				@click="readonly ? undefined : activeCustomer()"
				@click:clear="clearCustomer"
			></v-text-field>
		</v-col>
	</v-row>
	<v-dialog
		width="auto"
		v-model="dialog"
		persistent
	>
		<UtilDialogCard
			icon="account-heart-outline"
			title="ជ្រើសរើសអតិថិជន"
			@close="dialog=false"
		>
			<template #default>
				<v-sheet
					max-width="450"
					class="pb-2 "
				>
					<v-chip-group
						selected-class="text-accent font-weight-bold"
						center-active
						v-model="groupFilter"
					>
						<v-chip
							variant="outlined"
							value='all'
						>ទាំងអស់
						</v-chip>
						<template v-for="group in groups">
							<v-chip
								variant="outlined"
								:value="group.code"
								filter
							>{{ group.code }}
							</v-chip>
						</template>
					</v-chip-group>
				</v-sheet>
				<div class="pb-2">
					<v-text-field
						:label="$t('search')"
						hide-details
						placeholder="ស្វែងរក ឈ្មោះ, លេខទូរស័ព្ទ"
						autofocus
						clearable
						v-model="search"
					/>
				</div>
				<v-list
					density="compact"
					min-width="450"
					:height="550"
					lines="two"
					class="overflow-y-auto ma-0 pa-0 border-t"
				>
					<template v-if="customers.length > 0">
						<v-list-item
							v-for="(customer, index) in customers"
							class="text-body-2 border-b"
							@click="selectCustomer(customer)"
						>
							<template #title>
								<div class="text-body-2">
									<span>{{ index + 1 }}</span>.<b>{{ customer.group }}</b>-{{ customer.name }}
								</div>
							</template>
							<template #subtitle>
								<div class="text-caption">{{ customer.phone }}</div>
							</template>
							<template #append>
								<v-chip
									v-if="customer.paymentStatus != 'normal' && paymentStatus"
									label
									variant="elevated"
									size="small"
									:append-icon="paymentStatusMap[customer.paymentStatus]?.icon"
									:color="paymentStatusMap[customer.paymentStatus]?.color"
								>{{ paymentStatusMap[customer.paymentStatus]?.title }}
								</v-chip>
								<v-avatar
									variant="tonal"
									class="font-weight-bold"
									:color="customerGroupMap[customer.group]?.color"
									:text="customer.avatarUrl ? undefined : customer.name[0]"
									:image="customer.avatarUrl ? useImageUrl(customer.avatarUrl, 100, 100) : undefined"
								/>
							</template>
						</v-list-item>
					</template>
					<template v-else>
						<UtilEmpty/>
					</template>
				</v-list>
			</template>
		</UtilDialogCard>
	</v-dialog>
</template>

<style scoped>

</style>