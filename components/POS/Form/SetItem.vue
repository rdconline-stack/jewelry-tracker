<script setup lang="ts">
import type {CartItem, MaterialRate} from "~/types/pos";
import type {Product} from "~/types/inventory";
import {useToNumber} from "@vueuse/core";


const prop = defineProps<{
	item: Product,
	currentMaterialRate: MaterialRate;
}>();
const emit = defineEmits<{
	(e: 'close'): void,
	(e: 'add', item: any): void;
}>();
const form = ref(false);
const refInput = ref();
const submittedItem = ref<CartItem>({
	itemId: prop.item.itemId,
	quantity: null,
	laborCost: 0,
	weight: 0,
	materialRate: prop.currentMaterialRate.ask,
	title: prop.item.title,
	netLevel: prop.item.netLevel,
	avatarUrl: prop.item.avatarUrl,
	color: prop.item.color,
	categoryId: prop.item.categoryId,
	typeId: prop.item.typeId,
	materialCode: prop.item.materialCode
});
const laborChoose = ref('total');
const inputLaborCost = ref<number>(0);
const calculateWeightPrice = computed(() => {
	if (submittedItem.value.netLevel && submittedItem.value.materialRate) {
		return (
			useToNumber(submittedItem.value.weight).value
			* useToNumber(submittedItem.value.netLevel).value / 100
			* useToNumber(submittedItem.value.materialRate).value / 1000
		).toFixed(0);
	}
	return 0
})
const total = computed(() => {
	if (submittedItem.value.laborCost) {
		return useToNumber(calculateWeightPrice.value).value + useToNumber(submittedItem.value.laborCost).value
	}
	return useToNumber(calculateWeightPrice.value).value
})
watchEffect(() => {
	if (laborChoose.value === 'perUnit' && submittedItem.value.quantity) {
		submittedItem.value.laborCost = useToNumber(submittedItem.value.quantity).value * useToNumber(inputLaborCost.value).value;
	} else if (laborChoose.value === 'total') {
		submittedItem.value.laborCost = inputLaborCost.value;
	}
})
onMounted(() => {
	refInput.value.focus();
})
</script>

<template>
	<v-form
		v-model="form"
	>
		<v-card>
			<v-card-title class="pa-2 text-body-2">
				<div class="d-flex flex-column ga-1">
					<div>
						<v-chip label size="small" v-if="item.code">{{ item.code }}</v-chip>
					</div>
					<div>
						<InventoryUtilCategory
							:id="<number>item.categoryId"
							#default="{title}"
						>
							<b>{{ title }}-</b>
						</InventoryUtilCategory>
						<span>{{ item.title }}</span>
					</div>
				</div>
			</v-card-title>
			<v-divider></v-divider>
			<v-card-text class="pa-2  d-flex flex-row">
				<!--<editor-fold desc="Image and description">-->
				<div class="d-flex flex-column ga-1">
					<UtilImage
						:width="300"
						:height="300"
						:border="false"
						:src="item.avatarUrl || ''"
					/>
					<UtilNoteView
						:height="70"
						:width="300"
						:note="item.description || ''"
					/>
				</div>
				<!--</editor-fold>-->
				<v-sheet max-width="350" class=" text-body-2 pa-2">
					<v-text-field
						reverse
						:label="$t('quantitySell')"
						variant="outlined"
						density="comfortable"
						type="number"
						v-model="submittedItem.quantity"
						ref="refInput"
						@focusin="$event.target.select()"
						:rules="[
							v => !!v || $t('needToFill'),
							v => v >= 0 || $t('atLeast') + $t('weight') + '0',
							v => v <= item.quantity || $t('cannotBiggerThan')
						]"
					>
						<template #prepend>
							<div class="text-body-2 d-flex flex-row align-center">{{ $t('currentQuantity') }}:
								<v-sheet width="80" class="text-end">
									<v-chip class="font-weight-bold">x {{ item.quantity }}</v-chip>
								</v-sheet>
							</div>
						</template>
						<template #append-inner>
							P
						</template>
					</v-text-field>
					<v-sheet height="10"/>
					<v-text-field
						reverse
						:label="$t('weightSell')"
						variant="outlined"
						density="comfortable"
						type="number"
						v-model="submittedItem.weight"
						@focusin="$event.target.select()"
						:rules="[
							v => !!v || $t('needToFill'),
							v => v > 0 || $t('atLeast') + $t('weight') + '1',
							v => v <= item.weight || $t('cannotBiggerThan')
						]"
					>
						<template #prepend>
							<div class="text-body-2 d-flex flex-row align-center">
								{{ $t('currentWeight') }}:
								<v-sheet width="80" class="text-end">{{ item.weight }}</v-sheet>
							</div>
						</template>
						<template #append-inner>
							Tl
						</template>
					</v-text-field>
					<v-sheet height="10"/>
					<v-text-field
						reverse
						:label="$t('levelSell')"
						variant="outlined"
						density="comfortable"
						type="number"
						v-model="submittedItem.netLevel"
					>
						<template #prepend>
							<div class="text-body-2 d-flex flex-row align-center">{{ $t('material') }}:
								<v-sheet width="68" class="text-end">
									<v-chip>{{ item.materialCode }}</v-chip>
								</v-sheet>
							</div>
						</template>
						<template #append-inner>
							%
						</template>
					</v-text-field>
					<v-sheet height="10"/>
					<v-text-field
						reverse
						:label="$t('materialRateSell')"
						variant="outlined"
						density="comfortable"
						type="number"
						v-model="submittedItem.materialRate"
					>
						<template #prepend>
							<div class="text-body-2 d-flex flex-row align-center">{{ $t('materialRate') }}:
								<v-sheet width="68" class="text-end">
									<v-chip>{{ currentMaterialRate.ask }}</v-chip>
								</v-sheet>
							</div>
						</template>
					</v-text-field>
					<v-sheet height="10"/>
					<v-text-field
						reverse
						:label="$t('laborCost')"
						variant="outlined"
						density="comfortable"
						type="number"
						v-model="inputLaborCost"
						hide-details
						:rules="[
							v => v >= 0 || $t('cannotSmallerThan') + '0'
						]"
					>
						<template #prepend>
							<v-sheet class="text-end">
								<v-btn-toggle
									divided
									border
									density="comfortable"
									v-model="laborChoose"
									variant="elevated"
									selected-class="font-weight-bold text-error"
									mandatory
								>
									<v-btn value="total">{{ $t('total') }}</v-btn>
									<v-btn value="perUnit">{{ $t('perUnit') }}</v-btn>
								</v-btn-toggle>
							</v-sheet>
						</template>
						<template #append-inner>
							$
						</template>
					</v-text-field>
				</v-sheet>
				<!--<editor-fold desc="Summary carted item">-->
				<v-card elevation="0" width="250" border rounded class="border-dashed text-body-2  d-flex flex-column">
					<v-card-text class="pa-2">
						<v-row align="center" no-gutters class="ma-0 pa-0">
							<v-col cols="3">{{ $t('weight') }}</v-col>
							<v-col cols="9" align="end">
								<strong>{{ submittedItem.weight }}</strong> x {{ submittedItem.netLevel }}% =
							</v-col>
						</v-row>
						<v-row align="center" no-gutters class="my-2">
							<v-col cols="4">{{ $t('weightNet') }}</v-col>
							<v-col align="end">
								<v-chip label class="font-weight-bold" v-if="submittedItem.netLevel">
									{{ submittedItem.weight * submittedItem.netLevel / 100 }}
								</v-chip>
							</v-col>
						</v-row>
						<v-row align="center">
							<v-col>{{ $t('materialRate') }} ({{ submittedItem.materialCode }})</v-col>
							<v-col align="end">
								<v-chip
									size="x-small" class="font-weight-bold"
									:color="currentMaterialRate.askPercent < 0 ? 'red':'success'"
								>
									<template v-if="currentMaterialRate.askPercent > 0">+</template>
									{{ currentMaterialRate.askPercent }} %
								</v-chip>
								<span>&nbsp; {{ submittedItem.materialRate }}</span>
							</v-col>
						</v-row>
						<v-row align="center" class="mt-0">
							<v-col>{{ $t('weightPrice') }}</v-col>
							<v-col align="end">
								<b v-if="submittedItem.materialRate && submittedItem.netLevel">
									${{ calculateWeightPrice }}
								</b>
							</v-col>
						</v-row>
						<v-row align="center" class="mt-0">
							<v-col>{{ $t('laborPrice') }}</v-col>
							<v-col align="end">
							<span>
								${{ submittedItem.laborCost }}
							</span>
							</v-col>
						</v-row>
					</v-card-text>
					<v-spacer/>
					<v-divider class="mx-2"/>
					<v-card-actions>
						<div>{{ $t('total') }}:</div>
						<v-spacer/>
						<b class="text-indigo">$ {{ total }}</b>
					</v-card-actions>
				</v-card>
				<!--</editor-fold>-->
			
			</v-card-text>
			<v-divider></v-divider>
			<v-card-actions>
				<v-btn
					:text="$t('close')"
					@click="emit('close')"
				/>
				<v-spacer/>
				<v-btn
					:disabled="!form"
					variant="flat"
					:text="$t('submit')"
					@click="emit('add', submittedItem)"
				/>
			</v-card-actions>
		</v-card>
	</v-form>
</template>

<style scoped>

</style>