<script setup lang="ts">
interface Props {
	isRemaining: boolean
}

const props = defineProps<Props>()
const color = inject<any>('colors');
const item = inject<any>('item');
const emit = defineEmits(['close']);
onMounted(() => {
	submit.value.isRemaining = props.isRemaining;
})
const loading = ref(false);
const selectedMaterialStock = ref<any>();
const submit = ref<any>(
	{
		categoryId: null,
		materialId: null,
		entryId: null,
		note: null,
		photoUrls: null,
		materialCode: null,
		netLevel: null,
		weight: 0,
		isRemaining: null,
	}
);
const materialCategory = ref<any[]>([]);
const materials = ref<any[]>([]);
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
		if (submit.value.weight === null || submit.value.weight <= 0 || submit.value.weight > selectedMaterialStock.value.quantity) {
			return true
		}
	} else if (props.isRemaining) {
		if (submit.value.weight === null || submit.value.weight <= 0) {
			return true
		}
	}
});
const warnText = computed(() => {
	if (!props.isRemaining && selectedMaterialStock.value) {
		if (submit.value.weight > selectedMaterialStock.value.quantity) {
			return $t('cannotBiggerThan') + ' ' + selectedMaterialStock.value.quantity;
		}
	}
	if (submit.value.weight <= 0) {
		return $t('needBiggerThan') + ' 0';
	}
	
});
const clearWeight = () => {
	submit.value.weight = 0;
	selectedMaterialStock.value = null;
}
const selectMaterialStock = (event: any) => {
	if (event) {
		selectedMaterialStock.value = event;
	}
}
const onSubmit = async () => {
	loading.value = true
	submit.value.entryId = item.id;
	if (submit.value.isRemaining === false) {
		submit.value.materialId = selectedMaterialStock.value.id;
		submit.value.categoryId = selectedMaterialStock.value.categoryId;
		submit.value.materialCode = selectedMaterialStock.value.materialCode;
		submit.value.netLevel = selectedMaterialStock.value.netLevel;
		const res = await useEntry().upsertMaterial(submit.value);
		if (res) {
			console.log(res)
		}
		loading.value = false
		emit('close', res)
	}
	if (submit.value.isRemaining === true) {
		const res = await useEntry().upsertMaterial(submit.value);
		if (res) {
			emit('close', res)
			loading.value = false;
		}
	}
}

onMounted(async () => {
	materialCategory.value = (await useMaterial().listCategory()).value;
	materials.value = (await useMaterial().list()).value
})
</script>

<template>
	<v-card width="450">
		<v-card-title
			class="text-body-2 font-weight-bold"
			:class="isRemaining ? `bg-${color.remainMaterial}` : `bg-${color.addMaterial}`"
			v-text="isRemaining ? $t('return') + ' ' + $t('material') : $t('add') + ' ' + $t('material')"
		
		></v-card-title>
		<v-divider></v-divider>
		<v-card-text class="pa-2">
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
			<div v-if="isRemaining">
				<v-select
					variant="outlined"
					:label="$t('category')"
					:items="materialCategory"
					item-value="id"
					v-model="submit.categoryId"
				></v-select>
			</div>
			<div class="pb-1" v-if="!isRemaining">
				<MaterialSelectToUse
					:label="$t('selectMaterialToUse')"
					@selected="selectMaterialStock"
					@clear="clearWeight"
				/>
			</div>
			<div class="py-1 d-flex flex-row align-center ga-2" v-if="isRemaining">
				<v-sheet
					width="200"
				>
					<v-select
						variant="outlined"
						:label="$t('material')"
						:items="materials"
						item-value="code"
						v-model="submit.materialCode"
						clearable
						@click:clear="()=> {
                            submit.netLevel = 0
                        }"
					></v-select>
				</v-sheet>
				<v-text-field
					variant="outlined"
					:label="$t('netLevel')"
					type="number"
					hide-spin-buttons
					:rules="[
                        (v) => v > 0 || 'មិនអាចតូចជាងស្មើ ០',
                        (v) => v <= 100 || 'មិនអាចធំ ១០០',
                    ]"
					:readonly="!submit.materialCode"
					v-model="submit.netLevel"
				>
					<template #append-inner>
						<span>%</span>
					</template>
				</v-text-field>
			</div>
			<div class="pb-3">
				<v-text-field
					:label="$t('weight')"
					:disabled="validateWeight"
					class="font-weight-bold"
					variant="outlined"
					type="number"
					hide-details
					hide-spin-buttons
					v-model="submit.weight"
					@focusin="$event.target.select()"
				></v-text-field>
			</div>
			<v-sheet height="40" class="d-flex flex-row ga-2 text-error">
				<v-icon v-if="warnText">mdi-alert-box</v-icon>
				{{ warnText }}
			</v-sheet>
			<v-textarea
				:label="$t('remark')"
				variant="outlined"
				rows="2"
				v-model="submit.note"
			></v-textarea>
		</v-card-text>
		<v-divider></v-divider>
		<v-card-actions>
			<v-btn
				:text="$t('close')"
				variant="text"
				color="error"
				@click="emit('close')"
			></v-btn>
			<v-spacer></v-spacer>
			<v-btn
				variant="flat"
				color="indigo"
				:text="$t('submit')"
				:loading="loading"
				:disabled="validateForm"
				@click="onSubmit"
			></v-btn>
		</v-card-actions>
	</v-card>
</template>

<style scoped>

</style>