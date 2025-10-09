<script
	setup
	lang="ts"
>
const props = defineProps<{
	id?: string | number,
}>()
const emit = defineEmits<{
	(e: 'close', event?: number): void
}>();
const title = ref<string>($t('pickCustomer'));
const icon = ref<string>('account-eye');

const filter = ref({
	group: 'all',
	search: null,
})

const groups = ref<any[]>([]);
const items = ref<any[]>([]);

const customers = computed(() => {
	let filterCustomers: any[] = items.value;
	filterCustomers = filterCustomers.sort((a, b) => a.name.localeCompare(b.name));
	if (filter.value.group !== 'all') filterCustomers = Array.from(filterCustomers).filter(c => c.group === filter.value.group);
	if (filter.value.search) filterCustomers = searchStringKey(filterCustomers, ['phone', 'name'], filter.value.search);
	return filterCustomers;
});
const selected = ref<any[]>([])

const loading = ref<boolean>(false);
const fetchData = async () => {
	loading.value = true;
	const {group, customer} = await useCustomer().getGroupAndCustomer();
	if (group) groups.value = group;
	if (customer) items.value = customer;
	loading.value = false;
}
onMounted(() => {
	fetchData();
	if (props.id) selected.value[0] = props.id;
})
</script>

<template>
	<UtilDialogCard
		:title
		:icon
		@close="emit('close')"
	>
		<template #default>
			<v-sheet
				max-width="450"
				class="pb-2 "
			>
				<v-chip-group
					selected-class="text-accent font-weight-bold"
					center-active
					v-model="filter.group"
				>
					<v-chip
						variant="outlined"
						value='all'
					>ទាំងអស់
					</v-chip>
					<template v-for="group in Array.from(groups).filter(c => c.isActive)">
						<v-chip
							variant="outlined"
							:value="group.code"
							filter
						>{{ group.code }}
						</v-chip>
					</template>
				</v-chip-group>
			</v-sheet>
			<div class="pa-2">
				<v-text-field
					:label="$t('search')"
					hide-details
					placeholder="ស្វែងរក ឈ្មោះ, លេខទូរស័ព្ទ"
					autofocus
					clearable
					v-model="filter.search"
				/>
			</div>
			<v-list
				v-if="!loading"
				density="compact"
				height="550"
				min-width="450"
				lines="two"
				class="overflow-y-auto ma-0 pa-0 border-t"
				v-model:selected="selected"
			>
				<template v-if="customers.length > 0">
					<v-list-item
						v-for="(customer, index) in customers"
						class="text-body-2 border-b"
						:key="customer.id"
						:value="customer.id"
					>

						<template #prepend>
							<v-sheet min-width="40">{{ index + 1 }}.</v-sheet>
						</template>
						<template #title>
							<div class="text-body-2">
								<b>{{ customer.group }}</b>-{{ customer.name }}
							</div>
						</template>
						<template #subtitle>
							<div class="text-caption">{{ customer.phone }}</div>
						</template>
						<template #append="{isActive}">
							<v-avatar
								v-if="isActive"
								variant="tonal"
								color="success"
								icon="mdi-check-circle-outline"
							/>
						</template>
					</v-list-item>
				</template>
				<template v-else>
					<UtilEmpty/>
				</template>
			</v-list>
			<v-sheet
				min-width="450"
				:height="550"
				v-else
			>
				<UtilLoading/>
			</v-sheet>
		</template>
		<template #submit>
			<v-btn
				:disabled="selected.length === 0"
				:text="$t('pick')"
				variant="flat"
				@click="emit('close', selected[0])"
			></v-btn>
		</template>
	</UtilDialogCard>
</template>

<style scoped>

</style>