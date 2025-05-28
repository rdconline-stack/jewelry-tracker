<script
	setup
	lang="ts"
>
const prop = withDefaults(defineProps<{
	onlyMe?: boolean,
}>(), {
	onlyMe: true,
});

const {
	data,
	status
} = await useLazyAsyncData('material_inventory_only_me', () => useMaterial().listInventoryMaterial(
		true,
		{
			onlyMe: prop.onlyMe,
		}
	)
)
const categoryMap = useState<any>('materialCategoryMap');
const selectedItem = defineModel('stockCut', {
	default: [],
	required: true
})

</script>

<template>
	<v-sheet
		height="500"
		class="d-flex flex-column align-center justify-center"
		v-if="status === 'pending'"
	>
		<UtilLoading :text="$t('gettingStock')"/>
	</v-sheet>
	<div v-if="status === 'success'">
		<v-list
			active-class="bg-primary"
			class="ma-0 pa-0"
			height="500"
			lines="two"
			return-object
			v-model:selected="selectedItem"
			v-if="data.records && data.records.length>0"
		>
			<template v-for="item in data.records">
				<v-list-item
					class="border-b ma-0"
					:value="item"
				>
					<template #prepend>
						<div class="d-flex flex-column">
							<div class="d-flex flex-row ga-2">
								<strong>
									{{ item.title }}
								</strong>
								<UtilMaterialView
									variant="flat"
									:code="item.materialCode"
									:level="item.netLevel"
								/>
							</div>
							<div
								class="py-1 text-caption"
								v-if="categoryMap"
							>{{ categoryMap[item.categoryId]?.title || '' }}
							</div>
						</div>
					</template>
					<template #append>
						<div class="d-flex flex-column justify-center">
							<div class="fill-height justify-center text-body-2 d-flex align-center ">
								{{ formatNum(item.quantity) }}
							</div>
						</div>
					</template>
				</v-list-item>
			</template>
		</v-list>
		<v-sheet
			height="500"
			v-else
		>
			<UtilEmpty
				:opacity="60"
				color="warning"
				text="មិនមានស្តុក"
			/>
		</v-sheet>
	</div>

</template>

<style scoped>

</style>