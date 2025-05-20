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
	data: materials,
	status
} = await useLazyAsyncData('material_inventory', () => useMaterial().listInventoryMaterial(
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
		>
			<template v-for="item in materials">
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
							<div class="py-1 text-caption">{{ categoryMap[item.categoryId].title ?? '' }}</div>
						</div>
					</template>
					<template #append>
						<div class="d-flex flex-column justify-center">
							<div class="fill-height justify-center d-flex align-center ">
								{{ formatNum(item.quantity) }}
							</div>
						</div>
					</template>
				</v-list-item>
			</template>
		</v-list>
	</div>

</template>

<style scoped>

</style>