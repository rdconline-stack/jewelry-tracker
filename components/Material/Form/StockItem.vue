<script
	setup
	lang="ts"
>

interface Props {
	type: 'EDIT' | 'ADD';
	userId?: number;
	item?: any;
}

const prop = defineProps<Props>();
const emit = defineEmits<{
	(e: 'close', item?: any): void
}>();

const materialCodeList = ref<any[]>([]);
const submitData = ref<any>({
	id: null,
	userId: null,
	categoryId: null,
	title: null,
	materialCode: null,
	netLevel: null,
	initialQuantity: null
});

const cloneSubmitData = ref<any>({});
const loading = ref(false);
const selectedCategory = ref();
const materialCategoryMap = useState<any>('materialCategoryMap');
const updateCategory = (event: any) => {
	selectedCategory.value = event;
	submitData.value.categoryId = selectedCategory.value.id;
}
// const validateSubmit = computed(() => {
// 	if (prop.type === 'ADD') {
// 		if (
// 			submitData.value.categoryId === null
// 			|| submitData.value.materialCode === null
// 			|| submitData.value.initialQuantity === null
// 			|| submitData.value.netLevel === null
// 		) {
// 			return true
// 		}
// 	} else if (prop.type === 'EDIT' && cloneSubmitData.value) {
// 		if (
// 			submitData.value.categoryId === cloneSubmitData.value.categoryId
// 			&& submitData.value.title === cloneSubmitData.value.title
// 			&& submitData.value.materialCode === cloneSubmitData.value.materialCode
// 			&& submitData.value.netLevel === cloneSubmitData.value.netLevel
// 		) {
// 			return true;
// 		}
// 	}
// 	return false;
// });
const form = ref()
const onSubmit = async () => {
	loading.value = true;
	
	const res = await useMaterial().upsertHolderStock(submitData.value);
	if (res) {
		emit('close', res);
	}
	loading.value = false
}
onMounted(async () => {
	materialCodeList.value = (await useMaterial().list()).value;
	if (prop.type === 'EDIT') {
		if (prop.item) {
			submitData.value.id = prop.item.id;
			submitData.value.userId = prop.item.userId;
			submitData.value.categoryId = prop.item.categoryId;
			submitData.value.title = prop.item.title;
			submitData.value.materialCode = prop.item.materialCode;
			submitData.value.netLevel = prop.item.netLevel;
			cloneSubmitData.value = Object.assign(cloneSubmitData.value, submitData.value);
			selectedCategory.value = {
				title: materialCategoryMap.value[prop.item.categoryId].title,
				avatarUrl: materialCategoryMap.value[prop.item.categoryId].avatarUrl
			}
		}
	} else if (prop.type === 'ADD') {
		if (prop.userId) {
			submitData.value.id = null;
			submitData.value.userId = prop.userId;
			submitData.value.initialQuantity = 0;
		}
	}
})
</script>

<template>
	<UtilDialogCard
		:icon="type==='EDIT' ? 'archive-edit-outline' : 'view-grid-plus-outline'"
		:title="type === 'EDIT' ? $t('edit') + $t('stock') : $t('add') + $t('stock') "
		@close="emit('close')"
	>
		<v-form v-model="form">
			<div class="pa-2  d-flex flex-column ga-1">
				<UtilMaterialStockCategory
					#default="{dialog}"
					@selected="updateCategory"
				>
					<v-text-field
						:label="$t('category')"
						append-inner-icon="mdi-palette-swatch"
						readonly
						:model-value="selectedCategory?.title"
						@click="dialog"
					>
					</v-text-field>
				</UtilMaterialStockCategory>
				<v-text-field
					variant="outlined"
					:label="$t('title')"
					v-model="submitData.title"
					placeholder="ex: លស់ប្រភេទ..."
					:rules="[
						(value:any)=> !!(value != undefined && value != null && value !== '')  || $t('needToFill')
					]"
				></v-text-field>
				<div class="d-flex flex-row ga-2 py-2">
					<div>
						<v-select
							width="180"
							clearable
							:label="$t('material')"
							item-value="code"
							:items="materialCodeList"
							v-model="submitData.materialCode"
						
						></v-select>
					</div>
					<div>
						<v-text-field
							width="150"
							:label="$t('netLevel')"
							suffix="%"
							type="number"
							hide-spin-buttons
							:disabled="!submitData.materialCode"
							v-model.number="submitData.netLevel"
							:rules="[
								(value:any)=> !!(value != undefined && value != null && value !== '')  || $t('needToFill'),
								(value: number) => (value >= 1 && value <= 100) || $t('canBetween') + '1-100'
							]"
						/>
					</div>
				</div>
				<v-text-field
					variant="outlined"
					:disabled="type=== 'EDIT'"
					:label="$t('quantity') + $t('stock')"
					v-model="submitData.initialQuantity"
					type="number"
					hide-spin-buttons
					:rules="[
								(value:any)=> !!(value != undefined && value != null && value !== '')  || $t('needToFill'),
								(value: number) => value >= 0  || $t('atLeast') + '0'
							]"
					@focusin="$event.target.select()"
				></v-text-field>
			</div>
		</v-form>
		<template #submit>
			<v-btn
				variant="flat"
				color="success"
				:disabled="!form || !submitData.categoryId || loading"
				:text="type === 'ADD' ? $t('submit') : $t('edit')"
				:loading="loading"
				@click="onSubmit"
			></v-btn>
		</template>
	
	</UtilDialogCard>
</template>

<style scoped>

</style>