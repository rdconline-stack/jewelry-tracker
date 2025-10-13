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

const type = ref('stock')

const pickJW = (item: any) => {
	selectedItem.value = {...item};
	if (item) dialog.value = true;
}
onMounted(() => {
	useStone().list(true)
})

</script>

<template>
	<PaymentComponent #default="{ types,exchanges, refreshInit, carts, add, remove, summary, payload, setLabor , customer, submit, invalid, reset}">
		<div class="d-flex flex-row ga-2 pa-2">
			<div class="flex-fill">
				<PaymentTableJWFromCast
					:carts="carts"
					:reset-data="reset"
					@pick="e=> {
						if(type==='stock')	pickJW({...e, obj: {triggerIndex: null}})
					}"
				/>
			</div>
			<v-sheet
				min-width="950"
				max-width="950"
				elevation="5"
				class="text-body-2"
			>
				<div class="d-flex flex-row align-center justify-end">
					<div>
						<v-btn-toggle
							mandatory
							divided
							v-model="type"
							@update:model-value="refreshInit"
						>
							<template v-for="t in types">
								<v-btn
									:value="t.value"
									:append-icon="t.icon"
								>{{ t.value }}
								</v-btn>
							</template>
						</v-btn-toggle>
					</div>
					<v-spacer></v-spacer>
					<template
						v-for="e in exchanges"
						:key="e.code"
					>
						<div
							class="mr-1"
							v-if="e.ask"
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
						hover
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
										:replace-avatar-url="c.avatarUrl"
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
								<td class="text-accent">{{ formatCurrency(c.laborCost) }}</td>
								<td class="text-accent">{{ formatCurrency(c.chromeCost) }}</td>
								<td class="text-accent">{{ formatCurrency(c.settingCost) }}</td>
								<td class="font-weight-bold text-end">{{ formatCurrency(c.total) }}
								</td>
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
								<td
									colspan="10"
									class="bg-orange-lighten-5 text-end pa-0 ma-0"
								>
									<PaymentTableStoneSell
										onlyView
										:model-value="c.stones"
									/>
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
				<v-divider
					thickness="2"
					color="primary"
				/>
				<!--<editor-fold desc="Summary">-->
				<div class="pa-1 d-flex flex-row align-center ga-1">
					<div>
						<v-text-field
							class="font-weight-bold text-primary"
							reverse
							variant="solo"
							density="compact"
							min-width="200"
							hide-details
							color="primary"
						>
							<template #prepend>
								<v-sheet
									class="font-weight-medium text-body-2"
									:width="90"
								>
									ទម្ងន់ទាំងមូល:
								</v-sheet>
							</template>
							<template #default>
								<span class="text-body-2 font-weight-bold text-primary">
									{{ formatNum(summary.weight) }}</span>
							</template>
						</v-text-field>

					</div>
					<v-badge
						floating
						color="transparent"
						content="សុទ្ធ"
					>
						<span>=</span>
						<v-sheet
							min-width="50"
							class="text-end text-body-2 text-accent font-weight-bold"
						>{{ formatNum(summary.weightNet) }}
						</v-sheet>
					</v-badge>

					<v-spacer/>
					<div>
						<v-text-field
							readonly
							class="font-weight-bold"
							reverse
							variant="solo-inverted"
							density="compact"
							min-width="150"
							hide-details
						>
							<template #prepend>
								<v-sheet
									class="font-weight-medium text-body-2"
									:width="40"
								>
									តម្លៃទម្ងន់:
								</v-sheet>
							</template>
							<template #default>
								<span class="text-body-2 font-weight-bold">{{
										formatCurrency(summary.weightPrice, 'standard', 2) }}</span>
							</template>
						</v-text-field>
					</div>
					<div
						class="cursor-pointer"
						@click="setLabor"
					>
						<v-text-field
							class="font-weight-bold"
							reverse
							variant="solo-inverted"
							density="compact"
							min-width="180"
							color="accent"
							hide-details
						>
							<template #prepend>
								<v-sheet
									class="font-weight-medium text-body-2"
									:width="40"
								>
									ឈ្នួល:
								</v-sheet>
							</template>
							<template #default>
								<span class="text-body-2 font-weight-bold text-accent">{{
										formatCurrency(summary.laborCost, 'standard', 2) }}</span>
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
						>
							<template #prepend>
								<v-sheet
									class="font-weight-medium text-body-2"
									:width="65"
								>
									តម្លៃត្បូង:
								</v-sheet>
							</template>
							<template #default>
								<span class="text-body-2 font-weight-bold">{{
										formatCurrency(summary.stone, 'standard', 2) }}</span>
							</template>
						</v-text-field>
					</div>
				</div>
				<!--</editor-fold>-->
				<!--<editor-fold desc="Total">-->
				<div
					class="pa-1 d-flex flex-row ga-2 align-center"
				>

					<v-sheet
						rounded
						:height="70"
						class="d-flex flex-row justify-center ga-2 cursor-pointer"
						@click="customer"
					>
						<LogicCustomer
							:id="payload.customerId"
							#="{group, customerName,color, phone}"
						>

							<v-card
								v-if="payload.customerId"
								min-width="180"
								max-width="180"
								:height="70"
								:color
								variant="tonal"
								class="d-flex flex-row align-center justify-space-between pa-1"
							>
								<div
									class="d-flex flex-column align-start "
								>
									<div>{{ group }}</div>
									<div class="text-black font-weight-bold">{{ customerName }}</div>
									<div class="text-black text-caption">{{ phone }}</div>
								</div>
								<div>
									<v-avatar
										variant="text"
										size="40"
									></v-avatar>
								</div>
							</v-card>
							<v-card
								v-else
								min-width="180"
								max-width="180"
								:height="70"
								:color
								variant="tonal"
								class="d-flex flex-row align-center justify-center pa-1"
							>
								{{ $t('selectCustomer') }}
							</v-card>
						</LogicCustomer>
						<PaymentCardRemainCustomer :model-value="payload.customerId"/>
						<v-spacer/>
					</v-sheet>
					<v-spacer/>
					<div class="flex-fill fill-height justify-center d-flex flex-row">
						<v-text-field
							hide-details
							variant="solo-inverted"
							readonly
							reverse
						>
							<template #prepend>
								<v-sheet min-width="120">
									{{ $t('total') }}
								</v-sheet>
							</template>
							<template #default>
								<div class="font-weight-bold text-primary">{{ formatCurrency(summary.total) }}</div>
							</template>
						</v-text-field>
					</div>
					<v-sheet
						width="200"
						:height="70"
					>
						<v-btn
							:disabled="invalid"
							block
							class="fill-height"
							@click="submit"
						>
							invoice
						</v-btn>
					</v-sheet>
				</div>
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
	<!--	<v-sheet-->
	<!--		v-else-->
	<!--		:height="$vuetify.display.height - 50"-->
	<!--	>-->
	<!--		<UtilEmptyAccess/>-->
	<!--	</v-sheet>-->
</template>

<style scoped>

</style>