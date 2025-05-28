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


const selectedStock = ref<any>([])
const loading = ref(false);
const materials = ref<any[]>([]);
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
		if (!selectedStock.value) {
			return true;
		}
	}
});


const validateForm = computed(() => {
	if (!props.isRemaining) {
		if (submit.value.weight === null || submit.value.weight <= 0 || submit.value.weight > selectedStock.value.currentQuantity) {
			return true
		}
	} else if (props.isRemaining) {
		if ([null, undefined].includes(submit.value.weight) || [null, undefined].includes(submit.value.netLevel) || submit.value.weight <= 0 || !categoryId.value) {
			return true
		}
	}
});

const warnText = computed(() => {
	if (!props.isRemaining && selectedStock.value && selectedStock.value.length > 0) {
		if (submit.value.weight > selectedStock.value[0].quantity) {
			return $t('cannotBiggerThan') + $t('currentStock');
		}
	}
	if (submit.value.weight <= 0) {
		return $t('needBiggerThan') + ' 0';
		
	}
});
const categoryId = ref<number | null>(null)
const inputWeight = ref();
const updateCategory = (category: any) => {
	submit.value.isRemainingAudit = category.isAudit;
	if (submit.value.isRemainingAudit) {
		submit.value.weight = 0
		submit.value.netLevel = null;
		inputWeight.value.focus()
	}
}
const onSubmit = async () => {
	loading.value = true
	if (!props.isRemaining) {
		submit.value.materialId = selectedStock.value[0].id;
		submit.value.categoryId = selectedStock.value[0].categoryId;
		submit.value.materialCode = selectedStock.value[0].materialCode;
		submit.value.netLevel = selectedStock.value[0].netLevel;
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
onMounted(() => {
	if (props.isRemaining) {
		submit.value.materialCode = item?.materials[0]?.materialCode;
		submit.value.netLevel = item?.materials[0]?.netLevel;
	}
})

</script>

<template>
	<UtilDialogCard
		:title="isRemaining ? $t('return') + ' ' + $t('material') : $t('add') + ' ' + $t('material')"
		:class-header="isRemaining ? `bg-${color.remainMaterial}` : `bg-${color.addMaterial}`"
		:icon="isRemaining ? 'arrow-bottom-left-thin-circle-outline' : 'arrow-top-right-thin-circle-outline'"
		@close="emit('close', null)"
	>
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
				<LogicMaterialCategory
					v-if="isRemaining"
					#="{categories}"
				>
					<v-sheet width="350">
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
					</v-sheet>
				</LogicMaterialCategory>
				<!--<editor-fold desc="ត្រលប់">-->
				<div
					class="py-1 d-flex flex-row align-center ga-2"
					v-if="isRemaining"
				>
					<div>
						<v-select
							width="170"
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
					<div>
						<v-text-field
							variant="outlined"
							:label="$t('netLevel')"
							type="number"
							hide-spin-buttons
							ref="inputWeight"
							width="170"
							:rules="[
                                (v: any) => v > 0 || `${$t('needBiggerThan')} ០`,
                                (v: any) => v <= 100 || $t('cannotBiggerThan') + '100',
                            ]"
							:readonly="!submit.materialCode"
							@focusin="$event.target.select()"
							v-model="submit.netLevel"
							suffix="%"
						>
						</v-text-field>
					</div>
				</div>
				<!--</editor-fold>-->
				<!--<editor-fold desc="Same">-->
				<br>
				<div>
					<v-text-field
						:label="$t('weight')"
						:disabled="validateWeight"
						class="font-weight-bold"
						type="number"
						hide-details
						hide-spin-buttons
						v-model="submit.weight"
						@focusin="$event.target.select()"
					/>
				</div>
				<v-sheet
					height="40"
					class="d-flex flex-row align-center ga-2 text-error text-body-2"
				
				>
					<template v-if="warnText">
						<v-icon
							variant="tonal"
							icon="mdi-alert-rhombus"
						/>
						{{ warnText }}
					</template>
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
		<template #submit>
			<UtilBtnSubmit
				:loading="loading"
				:disabled="validateForm"
				@submit="onSubmit"
			></UtilBtnSubmit>
		</template>
	</UtilDialogCard>
</template>

<style scoped>

</style>