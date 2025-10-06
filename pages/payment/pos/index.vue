<script
	setup
	lang="ts"
>

const accessPage = useMenu().checkKey('menu_payment:pos');
const materialMap = useState<any>('materialMap', () => {
	return {}
});
const dialog = ref(false);
const selectedItem = ref<any>();

const pickJW = (item: any) => {
	selectedItem.value = {...item};
	if (item) dialog.value = true
}

</script>

<template>
	<div v-if="accessPage">
		<PaymentComponent #default="{exchanges, refreshInit, carts, add, remove}">
			<div class="d-flex flex-row ga-2 pa-2">
				<div class="flex-fill">
					<PaymentTableJWFromCast
						:carts="carts"
						@pick="e=> {pickJW({...e, obj: {triggerIndex: null}})}"
					/>
				</div>
				<v-sheet
					min-width="950"
					max-width="950"
					elevation="5"
					class="text-body-2"
				>
					<div class="d-flex flex-row align-center justify-end">
						<template
							v-for="e in exchanges"
							:key="e.code"
						>
							<div
								class="mr-1"
							>
								<b>{{ e.code }}</b>({{ e.name }}):
								<v-chip
									size="small"
									variant="elevated"
									:color="materialMap[e.code]?.color"
								>{{ formatNum(e.ask) }}
								</v-chip>
							</div>
						</template>
						<v-btn
							variant="text"
							icon="$reset"
							@click="refreshInit"
						/>
					</div>
					<v-divider/>
					<!--<editor-fold desc="Cart Items">-->
					<v-sheet
						:height="$vuetify.display.height  - 243"
						class="ma-0 pa-0"
					>
						<v-table
							fixed-header
							:height="$vuetify.display.height  - 243"
							density="compact"
							v-if="carts.length > 0"
						>
							<thead>
							<tr class="text-center">
								<th class="text-center">{{ $t('index') }}</th>
								<th class="text-center">{{ $t('jw') }}</th>
								<th class="text-center">{{ $t('material') }}</th>
								<th class="text-center">{{ $t('weight') }}</th>
								<th class="text-center">{{ $t('materialAskRate') }}</th>
								<th class="text-center">{{ $t('labor') }}</th>
								<th class="text-center">{{ $t('chrome') }}</th>
								<th class="text-center">{{ $t('setting') }}</th>
								<th class="text-center font-weight-bold">{{ $t('total') }}</th>
								<th></th>
							</tr>
							</thead>
							<tbody>
							<template v-for="(c, i) in carts">
								<tr>
									<td
										width="15"
										class="text-center"
									>{{ i + 1 }}.
									</td>
									<td class="pa-1 text-center">
										<UtilJewelryInformation
											:item="c.jwObj"
											width="280"
											hide-weight
											:show-material="false"
											show-category
										/>
									</td>
									<td>
										<UtilMaterialView
											:level="c.netLevel"
											:code="c.materialCode"
										/>
									</td>
									<td>{{ formatNum(c.weight) }}</td>
									<td>{{ formatNum(c.materialAskRate) }}</td>
									<td>{{ formatCurrency(c.laborCost) }}</td>
									<td>{{ formatCurrency(c.chromeCost) }}</td>
									<td>{{ formatCurrency(c.settingCost) }}</td>
									<td class="font-weight-bold text-end">{{ formatCurrency(c.total) }}</td>
									<td width="20">
										<div class="d-flex flex-column justify-center align-center">
											<v-btn
												variant="tonal"
												size="x-small"
												icon="mdi-pencil"
												@click="pickJW({
													...c.jwObj,
													obj: {
														 ...c,
														triggerIndex: i,
													}})"
											/>
											<v-btn
												size="x-small"
												color="error"
												icon="mdi-close"
												variant="text"
												@click="remove(i)"
											/>
										</div>
									</td>
								</tr>
								<tr v-if="c.stones && c.stones.length >0">
									<td colspan="10">
										{{ c.stones }}
									</td>
								</tr>
							</template>
							</tbody>
						</v-table>
						<template v-else>
							<UtilEmptyList/>
						</template>
					</v-sheet>
					<!--</editor-fold>-->
					<v-divider/>
					<!--<editor-fold desc="Summary">-->
					<div class="pa-1 d-flex flex-row ga-1">
						<div>
							<v-text-field
								class="font-weight-bold text-primary"
								reverse
								variant="solo"
								density="compact"
								min-width="240"
								hide-details
								color="primary"
								:model-value="formatNum(0)"
							>
								<template #prepend>
									<v-sheet
										class="font-weight-medium"
										:width="125"
									>
										ទម្ងន់ទាំងមូល:
									</v-sheet>
								</template>
							</v-text-field>
						</div>

						<v-spacer/>
						<div>
							<v-text-field
								class="font-weight-bold"
								reverse
								variant="solo-inverted"
								density="compact"
								min-width="180"
								hide-details
								:model-value="formatCurrency(0)"
							>
								<template #prepend>
									<v-sheet
										class="font-weight-medium"
										:width="40"
									>
										ទម្ងន់:
									</v-sheet>
								</template>
							</v-text-field>
						</div>
						<div>
							<v-text-field
								class="font-weight-bold"
								reverse
								variant="solo-inverted"
								density="compact"
								min-width="180"
								hide-details
								:model-value="formatCurrency(0, 'standard', 2)"
							>
								<template #prepend>
									<v-sheet
										class="font-weight-medium"
										:width="40"
									>
										ឈ្នួល:
									</v-sheet>
								</template>
							</v-text-field>
						</div>
						<div>
							<v-text-field
								class="font-weight-bold"
								reverse
								variant="solo-inverted"
								density="compact"
								min-width="180"
								hide-details
								:model-value="formatCurrency(0, 'standard', 2)"
							>
								<template #prepend>
									<v-sheet
										class="font-weight-medium"
										:width="65"
									>
										តម្លៃត្បូង:
									</v-sheet>
								</template>
							</v-text-field>
						</div>
					</div>
					<!--</editor-fold>-->
					<v-divider/>
					<!--<editor-fold desc="Total">-->
					<v-sheet
						:height="80"
						class="pa-1 d-flex flex-row"
					>
						<v-btn
							block
							class="fill-height"
						>
							invoice
						</v-btn>
					</v-sheet>
					<!--</editor-fold>-->
				</v-sheet>
			</div>
			<v-dialog
				v-model="dialog"
				persistent
			>
				<PaymentPOSPickJw
					:item="selectedItem"
					:material-rates="exchanges"
					@select="(event)=>{add({jwObj: selectedItem, ...event})}"
					@close="dialog=false"
				/>
			</v-dialog>
		</PaymentComponent>
	</div>
	<v-sheet
		v-else
		:height="$vuetify.display.height - 50"
	>
		<UtilEmptyAccess/>
	</v-sheet>
</template>

<style scoped>

</style>