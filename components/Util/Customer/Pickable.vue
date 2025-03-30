<script
	setup
	lang="ts"
>
const props = defineProps<{
	group?: string;
	customerFilter: number[];
}>();
const emit = defineEmits<{
	(e: 'close', res: any | null): void;
}>();
const search = ref()
const customers = computed(() => {
	let items = useState<any[]>('customers').value;
	if (items && items.length > 0) {
		items = items.sort((a, b) => a.name.localeCompare(b.name));
		if (props.group) {
			items = items.filter((item: any) => item.group == props.group);
		}
		if (props.customerFilter) {
			items = items.filter((item: any) => props.customerFilter.includes(item.id))
		}
		if (search.value) {
			items = items.filter((item: any) => item.name.toLowerCase().includes(search.value.toLowerCase()));
		}
	}
	return items
});
const selected = ref()
</script>

<template>
	<UtilDialogCard
		@close="emit('close', null)"
		:title="$t('pick') + $t('customer')"
		icon="account-heart-outline"
	>
		<div class="pa-2">
			<v-text-field
				width="400"
				append-inner-icon="$search"
				:placeholder="$t('search')"
				v-model="search"
			></v-text-field>
			<v-list
				rounded
				class="border pa-0"
				density="compact"
				:height="600"
				return-object
				v-model:selected="selected"
				mandatory
			>
				<template
					v-if="customers.length> 0"
				>
					<v-list-item
						v-for="(customer, index) in customers"
						color="primary"
						:class="index == customers.length -1 ? '': 'border-b'"
						:value="customer"
					>
						<template #title>
							<h4>{{ customer.name }}</h4>
						</template>
						<template #subtitle>
							<span class="text-caption">{{ customer.group }}</span>
						</template>
						<template #append>
							<pre>{{ customer.phone }}</pre>
						</template>
					</v-list-item>
				
				</template>
				<template
					v-if="customers.length == 0"
				>
					<UtilEmpty :text="$t('noData')"/>
				</template>
			</v-list>
		</div>
		<template #submit>
			<v-btn
				:disabled="!selected || selected.length == 0"
				@click="emit('close', {
					id: selected[0].id,
					name: selected[0].name,
				})"
				:text="$t('pick')"
				color="primary"
				variant="flat"
			/>
		</template>
	</UtilDialogCard>
</template>

<style scoped>

</style>