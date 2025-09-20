<script
	setup
	lang="ts"
>
import {InventoryStoneSubmitImport} from "#components";

const emit = defineEmits<{
	(e: 'close', res?: any): void,
	(e: 'submit'): void
}>();
const headers = ref([
	{
		title: $t('index'),
		key: 'index',
		sortable: false,
		width: 20,
	},
	{
		title: $t('stockItem'),
		key: 'item',
		sortable: false,
	},
	{
		title: $t('weight') + '(CT)',
		key: 'weight',
		sortable: false,
	},
	{
		title: $t('quantity') + '(P)',
		key: 'quantity',
		sortable: false,
		align: 'end'
	},
	{
		title: $t('buyPrice'),
		key: 'totalPrice',
		sortable: false,
		align: 'end'
	},
	{
		title: '',
		key: 'action',
		sortable: false,
		align: 'end',
	}
])
const dialog = ref(false);
const selectedItems = ref(null);
const pick = (item: any) => {
	selectedItems.value = item;
	dialog.value = true;
}
</script>

<template>
	<InventoryCart
		:submit-component="InventoryStoneSubmitImport"
		#="{carts, add, removeIndex, reset, submitForm}"
		@close="(event: any) => {
			emit('close', event)
		}"
	>
		<v-card>
			<v-toolbar>
				<template #prepend>
					<v-btn
						rounded
						variant="flat"
						class="font-weight-bold"
						text="close"
						prepend-icon="mdi-close"
						@click="emit('close')"
					/>
					<span class="text-body-1 px-2">ទិញត្បូងចូលស្តុក</span>
				</template>
			</v-toolbar>
			<div class="d-flex flex-row pa-1 ga-1">
				<div class="flex-fill">
					<InventoryStoneStocks
						:carts="carts"
						@selected="pick"
					/>
				</div>
				<v-sheet
					border
					rounded
					:width="670"
					min-width="670"
					max-width="670"
				>
					<v-data-table-virtual
						density="compact"
						fixed-header
						:items="carts"
						:headers
						:height="$vuetify.display.height - 103"
					>
						<template #no-data>
							<UtilEmptyList/>
						</template>
						<template #item.index="{index}">
							<b>{{ index + 1 }}.</b>
						</template>
						<template #item.item="{item}">
							<InventoryCardItem :item/>
						</template>
						<template #item.weight="{value}">
							<span class="text-accent">{{ formatNum(value, 'standard', 2) }}ct</span>
						</template>
						<template #item.quantity="{value}">
							<span class="text-primary text-end">{{ formatNum(value) }}p</span>
						</template>
						<template #item.totalPrice="{value}">
							<span class="font-weight-bold">{{ formatCurrency(value, 'standard', 2) }}</span>
						</template>
						<template #item.action="{item, index}">
							<v-btn
								variant="text"
								size="small"
								color="error"
								icon="mdi-close-circle"
								@click="removeIndex(index)"
							/>
						</template>
						<template #bottom>
							<v-divider></v-divider>
							<div class="d-flex flex-row align-center pl-2 ga-2 bg-indigo-lighten-5">
								<span>ទម្ងន់សរុប:</span>
								<v-chip
									size="small"
									color="accent"
									variant="elevated"
									class="font-weight-bold"
								>{{ formatNum(sumKeys(carts, ['weight']), 'standard', 2) }}ct
								</v-chip>
								<span>ចំនួនគ្រាប់សរុប:</span>
								<v-chip
									size="small"
									color="primary"
									variant="elevated"
									class="font-weight-bold"
								>{{ formatNum(sumKeys(carts, ['quantity'])) }}p
								</v-chip>
								<span>តម្លៃទិញសរុប:</span>
								<v-chip
									variant="text"
									size="small"
									class="font-weight-bold"
								>{{ formatCurrency(sumKeys(carts, ['totalPrice']), 'standard', 2) }}
								</v-chip>
								<v-spacer/>
								<v-sheet width="120">
									<v-btn
										height="44"
										block
										@click="submitForm"
									>Buy
									</v-btn>
								</v-sheet>
							</div>
						</template>
					</v-data-table-virtual>
				</v-sheet>
			</div>
		</v-card>
		<v-dialog
			v-model="dialog"
			width="auto"
			persistent
		>
			<InventoryImportPick
				:item="selectedItems"
				@close="dialog=false"
				@selected="p=> {add(p);dialog=false}"
			/>
		</v-dialog>
	</InventoryCart>
</template>

<style scoped>

</style>