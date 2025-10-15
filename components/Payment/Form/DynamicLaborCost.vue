<script
	setup
	lang="ts"
>
const props = defineProps<{
	carts: any[]
}>()

const emit = defineEmits<{
	(e: 'close'): void;
	(e: 'update', arr: any[]): void
}>()
const title = $t('setDynamicLaborCost');
const icon = 'calculator-variant';

const headers = ref<any[]>([
	{
		title: $t('materialAndLevel'),
		key: 'materialAndLevel',
		sortable: false,
	},
	{
		title: $t('total') + $t('weight'),
		key: 'weight',
		align: 'end',
		sortable: false,
	},
	{
		title: $t('newSetLaborCost'),
		key: 'newSetLaborCost',
		sortable: false,
	},
	{
		title: $t('jw'),
		key: 'jewelries',
		align: 'center',
		sortable: false,
	},
])

const input = ref<any>({});
const pickJewelries = ref([])

const materialAndNetLevelMap = computed(() => {
	const materialSet = [...new Set(Array.from(props.carts).map(c => c.materialCode))];
	const netLevelSet = [...new Set(Array.from(props.carts).map(c => c.netLevel))];

	let newArray: any[] = [];


	Array.from(materialSet).forEach((material: any) => {
		netLevelSet.forEach((netLevel: any) => {
			const filtered = Array.from(props.carts)
				.filter(c => (c.materialCode === material && c.netLevel === netLevel));
			const filteredSelects = filtered.filter(c => pickJewelries.value.includes(c.jewelryCode));
			if (filtered.length > 0) {
				const totalLaborCost = input.value[`${material}-${netLevel}`] ? input.value[`${material}-${netLevel}`] : 0;
				const totalWeight = sumKeys(filteredSelects, ['weight']);
				const labourCostPerLi = totalLaborCost / totalWeight;
				const isSelect = (jewelryCode: string): boolean => pickJewelries.value.includes(jewelryCode);
				newArray.push({
					materialCode: material,
					netLevel: netLevel,
					weight: totalWeight,
					jewelries: filtered.map(j => {
						const weight = j.weight;
						return {
							replaceAvatarUrl: j.avatarUrl,
							oldLaborCost: j.laborCost,
							...j.jwObj,
							weight,
							jewelryCode: j.jewelryCode,
							isSelect: isSelect(j.jewelryCode),
							newLaborCost: isSelect(j.jewelryCode) ? labourCostPerLi * weight : 0,
						}
					}),
					newSetLaborCost: totalLaborCost,
				})
			}
		})
	})
	return newArray;
});

const updateArr = () => {
	const arrayMap = Array.from(materialAndNetLevelMap.value)
		.flatMap(mn => mn.jewelries)
		.map(item => ({
			jewelryCode: item.jewelryCode,
			newLaborCost: item.newLaborCost,
		}))
		.filter(item => pickJewelries.value.includes(item.jewelryCode));
	emit('update', arrayMap)
}
onMounted(() => {
	// pickJewelries.value = [...new Set(Array.from(props.carts).map(c => c.jwObj.id))];
})
</script>

<template>
	<UtilDialogCard
		:title
		:icon
		@close="emit('close')"
	>
		<v-data-table-virtual
			fixed-header
			hover
			:headers
			:height="700"
			:items="materialAndNetLevelMap"
		>
			<template #item.materialAndLevel="{item}">
				<UtilMaterialView
					:code="item.materialCode"
					:level="Number(item.netLevel)"
				/>
			</template>
			<template #item.weight="{value}">
				<b class="text-primary">{{ formatNum(value) }}</b>
			</template>
			<template #item.newSetLaborCost="{value, item}">
				<v-text-field
					width="120"
					prefix="$"
					reverse
					hide-details
					hide-spin-buttons
					type="number"
					v-model="input[`${item.materialCode}-${item.netLevel}`]"
					@focusin="$event.target.select()"
				></v-text-field>
			</template>
			<template #item.jewelries="{value, item}">
				<v-list
					class="ma-0 pa-0"
					v-model:selected="pickJewelries"
					select-strategy="classic"
				>
					<v-list-item
						v-for="item in value"
						:value="item.jewelryCode"
					>
						<template v-slot:prepend="{ isSelected, select }">
							<v-list-item-action start>
								<v-checkbox-btn
									:model-value="isSelected"
									@update:model-value="select"
								></v-checkbox-btn>
								<UtilJewelryInformation
									hide-weight
									:show-material="false"
									:item
									:replace-avatar-url="item.replaceAvatarUrl"
									width="320"
								/>
							</v-list-item-action>
						</template>
						<template #append>
							<div class="d-flex flex-column align-end ga-1 pa-1">
								<div>ទម្ងន់លក់៖
									<v-chip
										size="small"
										class="font-weight-bold"
										label
									>{{ formatNum(item.weight) }}
									</v-chip>
								</div>
								<v-text-field
									variant="solo-inverted"
									hide-details
									min-width="320"
									max-width="320"
									readonly
									reverse
								>
									<template #prepend>
										<v-sheet
											min-width="160"
											max-width="160"
											class="d-flex flex-row justify-space-between align-center"
										>
											<span class="text-body-2">  {{ $t('hasBeenSet') }}:
											</span>
											<v-spacer/>
											<v-chip
												class="font-weight-bold"
												color="primary"
											>{{
													formatCurrency(item.oldLaborCost, 'standard', 2) }}
											</v-chip>
										</v-sheet>
									</template>
									<template #prepend-inner>
										<v-icon
											size="small"
											icon="mdi-tag-arrow-right-outline"
										/>
									</template>
									<template #default>
										<div class="text-accent font-weight-bold">
											{{ formatCurrency(item.newLaborCost, 'standard', 2) }}
										</div>
									</template>
								</v-text-field>
							</div>
						</template>
					</v-list-item>
				</v-list>
			</template>
			<template #bottom>
				<v-divider/>
				<div class="d-flex flex-row justify-space-between pa-2">
					<v-spacer/>
					<div>{{ $t('total') + $t('laborCost') }}:
						<span class="font-weight-bold">{{
								formatCurrency(sumKeys(materialAndNetLevelMap, ['newSetLaborCost'])) }}
						</span>
					</div>
				</div>
			</template>
		</v-data-table-virtual>
		<template #submit>
			<v-btn
				text="update"
				variant="flat"
				@click="updateArr"
			></v-btn>
		</template>
	</UtilDialogCard>
</template>

<style scoped>

</style>