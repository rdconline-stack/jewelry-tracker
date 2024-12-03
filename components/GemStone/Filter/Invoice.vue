<script
	setup
	lang="ts"
>
const emit = defineEmits<{
	(e: 'update:filtered'): void;
}>();
const status = computed(() => {
	const statuses = useState<any>('statusInvoices')
	if (statuses.value && statuses.value.length > 0) {
		return statuses.value
	}
	return []
});
const statusPayment = computed(() => {
	const statuses = useState<any>('statusPayments')
	if (statuses.value && statuses.value.length > 0) {
		return statuses.value
	}
	return []
});
const loading = defineModel('loading', {
	default: false
})
const filter = defineModel('filter',
	{
		default: {
			startDate: null,
			endDate: null,
			dateFilter: null,
			search: null,
			status: null,
			paymentStatus: null,
			customerId: null
		}
	}
)

</script>

<template>
	<div class="d-flex flex-row ga-2 pb-2 px-2">
		<v-responsive
			max-width="220"
			class="pt-2"
		>
			<v-select
				:label="$t('status')"
				:items="status"
				hide-details
				clearable
				v-model="filter.status"
				@update:model-value="emit('update:filtered')"
			>
				<template #selection="{item}">
					<div
						class="d-flex flex-row justify-space-between ga-3 "
						:class="`text-${item.raw.color}`"
					>
						<span>{{ $t(item.raw.value) }}</span>
						<v-icon :icon="item.raw.icon"/>
					</div>
				</template>
				<template #item="{item, props}">
					<v-list-item
						v-bind="props"
						:append-icon="item.raw.icon"
					>
						<template #title>
							<div>{{ $t(item.raw.title) }}</div>
						</template>
						<template #append>
							<v-icon
								:color="item.raw.color"
								:icon="item.raw.icon"
							/>
						</template>
					</v-list-item>
				</template>
			</v-select>
		</v-responsive>
		<v-responsive
			max-width="240"
			class="pt-2"
		>
			<v-select
				:label="$t('payment')"
				:items="statusPayment"
				hide-details
				clearable
				v-model="filter.paymentStatus"
				@update:model-value="emit('update:filtered')"
			>
				<template #selection="{item}">
					<div
						class="d-flex flex-row justify-space-between ga-3 "
						:class="`text-${item.raw.color}`"
					>
						<span class="font-weight-bold">{{ $t(item.raw.title) }}</span>
						<v-icon :icon="item.raw.icon"/>
					</div>
				</template>
				<template #item="{item, props}">
					<v-list-item
						v-bind="props"
						:append-icon="item.raw.icon"
					>
						<template #title>
							<div>{{ $t(item.raw.title) }}</div>
						</template>
						<template #append>
							<v-icon
								:color="item.raw.color"
								:icon="item.raw.icon"
							/>
						</template>
					</v-list-item>
				</template>
			</v-select>
		</v-responsive>
		<v-responsive
			max-width="220"
			class="pt-2"
		>
			<v-text-field
				:label="$t('search')"
				hide-details
				v-model="filter.search"
				@keydown.enter="emit('update:filtered')"
			></v-text-field>
		</v-responsive>
		<v-responsive class="pt-2">
			<slot name="extend"></slot>
		</v-responsive>
	</div>
</template>

<style scoped>

</style>