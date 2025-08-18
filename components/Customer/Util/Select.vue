<script
	setup
	lang="ts"
>
const groupValue = defineModel('group', {
	type: String,
	default: null
})
const dialog = ref(false);

const groups = useState<any[]>('customerGroups', () => {
	return []
});
const search = ref()
const customers = computed(() => {
	const customersState = useState<any[]>('customers', () => []);
	let filterCustomers = customersState.value;
	if (groupValue.value) filterCustomers = filterCustomers.filter((customer) => customer.group === groupValue.value);
	if (search.value) filterCustomers = filterCustomers.filter((customer) => customer.name.localeCompare(search.value));
	filterCustomers = filterCustomers.sort((a, b) => a.name.localeCompare(b.name));
	return filterCustomers;
});

</script>

<template>
	<v-row
		dense
	>
		<v-col cols="6">
			<v-select
				:items="groups"
				item-title="code"
				item-value="code"
				hide-selected
				clearable
				:label="$t('group')"
				v-model="groupValue"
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
				:label="$t('customer')"
				@click="dialog=true"
			></v-text-field>
		</v-col>
	</v-row>
	<v-dialog
		width="auto"
		v-model="dialog"
	>
		<UtilDialogCard
			icon="account-heart-outline"
			title="ជ្រើសរើសអតិថិជន"
			@close="dialog=false"
		>
			<template #default>
				<div>
					<v-text-field
						:label="$t('search')"
						v-model="search"
					/>
				</div>
				<v-list
					density="compact"
					min-width="350"
					:height="550"
					lines="two"
					class="overflow-y-auto ma-0 pa-0"
				>
					<template v-for="(customer, index) in customers">
						<v-list-item
							class="text-body-2 border-b"
						>
							<template #title>
								
								<div class="text-body-2">{{ index + 1 }}.<b>{{ customer.group }}</b>-{{ customer.name }}
								</div>
							</template>
							<template #subtitle>
								<div class="text-caption">{{ customer.phone }}</div>
							</template>
							<template #append>
								<v-avatar
									variant="tonal"
									:text="customer.name[0]"
								/>
							</template>
						</v-list-item>
					</template>
				</v-list>
			</template>
		</UtilDialogCard>
	</v-dialog>
</template>

<style scoped>

</style>