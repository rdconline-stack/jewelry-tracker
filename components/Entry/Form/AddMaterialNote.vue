<script
	setup
	lang="ts"
>


const props = defineProps<{
	isRemaining: boolean;
}>()
const color = inject<any>('colors');
const item = inject<any>('item');

const emit = defineEmits<{
	(e: 'close', res: any | null): void;
}>();

const loading = ref(false);

const materialCategory = ref<any[]>([]);
const materials = ref<any[]>([]);

const selectedMaterialStock = ref<any>({
	currentQuantity: null,
	title: null,
	materialCode: null,
	netLevel: null,
	categoryId: null,
});


const submit = ref<any>(
	{
		isRemaining: props.isRemaining,
		entryId: item.id,
		
		categoryId: null,
		materialId: null,
		
		note: null,
		photoUrls: null,
		materialCode: null,
		netLevel: null,
		
		weight: 0,
		isRemainingAudit: false
	}
);
const validateWeight = computed(() => {
	if (props.isRemaining) {
		if (submit.value.netLevel <= 0 || submit.value.netLevel > 100) {
			return true;
		}
	} else if (!props.isRemaining) {
		if (!selectedMaterialStock.value) {
			return true;
		}
	}
});
const validateForm = computed(() => {
	if (!props.isRemaining) {
		if (submit.value.weight === null || submit.value.weight <= 0 || submit.value.weight > selectedMaterialStock.value.currentQuantity) {
			return true
		}
	} else if (props.isRemaining) {
		if ([null, undefined].includes(submit.value.weight) || [null, undefined].includes(submit.value.netLevel) || submit.value.weight <= 0 || !categoryId.value) {
			return true
		}
	}
});
const warnText = computed(() => {
	if (!props.isRemaining && selectedMaterialStock.value) {
		if (submit.value.weight > selectedMaterialStock.value.currentQuantity) {
			return $t('cannotBiggerThan') + ' ' + selectedMaterialStock.value.currentQuantity;
		}
	}
	if (submit.value.weight <= 0) {
		return $t('needBiggerThan') + ' 0';
		
	}
});

const categoryId = ref<number | null>(null)
const inputWeight = ref();
const selectedStock = ref([])
const updatedMaterialStockUsage = (ctx: any) => {
	selectedMaterialStock.value = {
		currentQuantity: ctx.quantity,
		title: ctx.title,
		materialCode: ctx.materialCode,
		netLevel: ctx.netLevel,
		categoryId: ctx.categoryId,
	}
}
const updateCategory = (category: any) => {
	submit.value.isRemainingAudit = category.isAudit;
	if (submit.value.isRemainingAudit) {
		submit.value.netLevel = null;
		inputWeight.value.focus()
	}
}
const onSubmit = async () => {
	loading.value = true
	if (!props.isRemaining) {
		submit.value.categoryId = selectedMaterialStock.value.categoryId;
		submit.value.materialCode = selectedMaterialStock.value.materialCode;
		submit.value.netLevel = selectedMaterialStock.value.netLevel;
		const res = await useEntry().upsertMaterial(submit.value);
		emit('close', res)
	} else if (props.isRemaining) {
		submit.value.categoryId = categoryId.value;
		const res = await useEntry().upsertMaterial(submit.value);
		if (res) {
			emit('close', res)
		}
	}
	
	loading.value = false;
}
const materialCode = computed(() => {
	if (props.isRemaining) {
		submit.value.materialCode = item?.materials[0]?.materialCode;
		submit.value.netLevel = item?.materials[0]?.netLevel;
	}
	return {code: item?.materials[0]?.materialCode, level: item?.materials[0]?.netLevel};
})
onMounted(async () => {
	materialCategory.value = (await useMaterial().listCategory()).value;
	if (props.isRemaining) {
		submit.value.materialCode = item?.materials[0]?.materialCode;
		submit.value.netLevel = item?.materials[0]?.netLevel;
	}
	await useMaterial().listInventoryMaterial(true, {onlyMe: true});
})

</script>

<template>
	<v-card min-width="380">
		<v-card-title
			class="text-body-2 font-weight-bold"
			:class="isRemaining ? `bg-${color.remainMaterial}` : `bg-${color.addMaterial}`"
			v-text="isRemaining ? $t('return') + ' ' + $t('material') : $t('add') + ' ' + $t('material')"
		></v-card-title>
		<v-divider></v-divider>
		<v-card-text class=" pa-2 d-flex flex-row ga-2">
			<v-sheet
				width="400"
				border
				class="d-flex flex-column text-body-2"
				v-if="!isRemaining"
			>
				<div class="text-center d-flex flex-row align-center justify-center ga-2 py-3 text-indigo font-weight-bold">
					<pre>{{ $t('stock') + $t('material') }}</pre>
					<v-icon icon="mdi-palette-swatch-variant"/>
				</div>
				<v-divider
					color="primary"
				/>
				<div>
					<MaterialStockUsage v-model:stock-cut="selectedStock"/>
				</div>
			</v-sheet>
			<LogicMaterialCategory
				v-if="isRemaining"
				#="{categories}"
			>
				<v-chip-group
					mandatory
					column
					v-model="categoryId"
				>
					<v-chip
						v-for="(c, i) in categories"
						:value="c.id"
						:key="i"
						:label="c.isAudit"
						:selected-class="c.isAudit?'bg-orange-darken-1':'bg-primary'"
						:prepend-icon="c.isAudit?'mdi-recycle-variant': ''"
						:text="c.title"
						@click="updateCategory(c)"
					/>
				</v-chip-group>
			</LogicMaterialCategory>
			<div class="d-flex flex-column flex-fill">
				<div class="d-flex align-center justify-center">
					<UtilViewUpload
						:width="200"
						:height="160"
						:crop="true"
						@uploaded="args => {
                            submit.photoUrls = args;
                        }"
					/>
				</div>
				<br>
				<!--<editor-fold desc="ត្រលប់">-->
				<div
					class="py-1 d-flex flex-row align-center ga-2"
					v-if="isRemaining"
				>
					<div>
						<v-select
							width="220"
							:label="$t('material')"
							:items="materials"
							:model-value="materialCode.code"
							item-value="code"
							readonly
							@click:clear="()=> {
                            submit.netLevel = 0
                        }"
						></v-select>
					</div>
					<v-text-field
						variant="outlined"
						:label="$t('netLevel')"
						type="number"
						hide-spin-buttons
						ref="inputWeight"
						width="220"
						:rules="[
                        (v: any) => v > 0 || `${$t('needBiggerThan')} ០`,
                        (v: any) => v <= 100 || $t('cannotBiggerThan') + '100',
                    ]"
						:readonly="!submit.materialCode"
						@focusin="$event.target.select()"
						v-model="submit.netLevel"
					>
						<template #append-inner>
							<span>%</span>
						</template>
					</v-text-field>
				</div>
				<!--</editor-fold>-->
				<div
					class="pb-1"
					v-if="!isRemaining"
				>
					<!--<editor-fold desc="ផ្តល់">-->
					<MaterialSelectToUse
						@selected:id="value => {
                        submit.materialId = value;
                    }"
						@selected:model="updatedMaterialStockUsage"
						#default="{active}"
					>
						<v-text-field
							width="250"
							variant="outlined"
							:active="!!submit.materialId"
							:label="$t('selectMaterialToUse')"
							append-icon="mdi-database-arrow-left-outline"
							@click:append="active"
							@click:control="active"
						>
							<template #default>
								<div v-if="submit.materialId">
									{{ selectedMaterialStock.title }}
									(
									<UtilMaterialView
										size="small"
										:code="selectedMaterialStock.materialCode"
										:level="selectedMaterialStock.netLevel"
									/>
									)
								</div>
							</template>
							<template #append-inner>
								{{ selectedMaterialStock.currentQuantity }}
							</template>
						</v-text-field>
					</MaterialSelectToUse>
					<!--</editor-fold>-->
				</div>
				
				
				<!--<editor-fold desc="Same">-->
				<div class="pb-3">
					<v-text-field
						:label="$t('weight')"
						:disabled="validateWeight"
						class="font-weight-bold"
						type="number"
						hide-details
						hide-spin-buttons
						v-model="submit.weight"
						@focusin="$event.target.select()"
					></v-text-field>
				</div>
				<v-sheet
					height="40"
					class="d-flex flex-row ga-2 text-error"
				>
					<v-icon v-if="warnText">mdi-alert-box</v-icon>
					{{ warnText }}
				</v-sheet>
				<div>
					<v-textarea
						:label="$t('remark')"
						variant="outlined"
						rows="2"
						v-model="submit.note"
					></v-textarea>
				</div>
				<!--</editor-fold>-->
			</div>
		</v-card-text>
		<v-divider></v-divider>
		<v-card-actions>
			<UtilBtnClose
				@close="emit('close', null)"
			></UtilBtnClose>
			<v-spacer></v-spacer>
			<UtilBtnSubmit
				:loading="loading"
				:disabled="validateForm"
				@submit="onSubmit"
			></UtilBtnSubmit>
		</v-card-actions>
	</v-card>
</template>

<style scoped>

</style>