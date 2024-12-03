<script
	setup
	lang="ts"
>
const stoneMap = useState<any>('stoneMap');
const shapeMapById = useState<any>('shapeMapById');

const listed = defineModel('selectedItems', {
	default: []
})

</script>

<template>
	<div>
		<div class="d-flex flex-row align-center ga-2 pa-2 bg-white">
			{{ $t('tableSellStone') }}
		</div>
		<v-divider/>
		<v-list
			class="pa-0 ma-0"
			:height="$vuetify.display.height - 170"
		>
			<UtilEmpty
				:text="$t('noData')"
				:opacity="0.5"
				v-if="listed.length === 0"
			/>
			<v-list-item
				class="border-b text-body-2"
				v-for="(item, index) in listed"
			>
				<template #prepend>
					{{ index + 1 }}.
					<v-sheet width="80">{{ item.code }}</v-sheet>
					<v-sheet
						width="100"
						class="text-body-2"
					>
						<b>{{ item.length }}mm</b> <span v-if="!shapeMapById[item.shapeId].isWidthEqual">x{{
							item.width
						}}</span></v-sheet>
					<div>
						<v-chip size="small">{{ item.color }}</v-chip>
						<v-chip
							size="small"
							color="indigo"
							class="font-weight-bold"
						>{{ stoneMap[item.typeId].name }}
						</v-chip>
						<v-chip
							size="small"
							color="orange"
							class="font-weight-bold"
						>{{ shapeMapById[item.shapeId].shapeName.toUpperCase() }}
						</v-chip>
					</div>
				</template>
				<template #append>
					<v-sheet min-width="50">
						<v-chip v-if="item.quantitySell">{{ item.quantitySell }} p</v-chip>
						<v-chip v-if="item.weightSell">{{ item.weightSell }} ct</v-chip>
					</v-sheet>
					<div class="px-2 font-weight-bold">x</div>
					<v-sheet
						width="70"
						class="text-end"
					>
					<span v-if="item.priceAsQuantitySell"> ${{
							formatNumber(item.priceAsQuantitySell, 'standard', 2)
						}}</span>
						<span v-if="item.priceAsWeightSell"> ${{
								formatNumber(item.priceAsWeightSell, 'standard', 2)
							}}</span>
					</v-sheet>
					
					<v-sheet
						width="100"
						class="text-end font-weight-bold d-flex flex-row justify-space-between px-2"
					><span>=</span>${{ formatNumber(item.totalPrice, 'standard', 2) }}
					</v-sheet>
					<v-btn
						icon="mdi-close-circle"
						variant="text"
						@click="listed.splice(index, 1)"
					></v-btn>
				
				</template>
			
			</v-list-item>
		</v-list>
	</div>

</template>

<style scoped>

</style>