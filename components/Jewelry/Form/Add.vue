<script
	setup
	lang="ts"
>

const props = defineProps<{
	edit?: any,
	clone?: boolean
}>();

const emit = defineEmits<{}>();
const form = ref<boolean>();
const groupCustomer = ref();
const categoryIds = ref([]);
const submitData = ref<any>({
	id: null,
	categoryId: null,
	avatarUrl: null,
	description: null,
	materialCode: null,
	netLevel: null,
	initWeight: null,
	customerId: null,
	referenceCode: null
});

const loading = ref(false);
const onSubmit = async () => {
	loading.value = true;
	jsonLog(submitData.value);
	// const response = await useJewelry().upsert(submitData.value);
	// if (response) {
	// 	emit('close', submitData);
	// }
	loading.value = false
}
const title = computed(() => {
	if (props.edit && props.edit.id) {
		return props.clone ? 'បង្កើតគ្រឿងជួសជុលបន្ត' : $t('edit');
	}
	return $t('addJewelryFixType');
})
onMounted(() => {
	if (props.edit && props.edit.id) {
		submitData.value = {
			...submitData.value,
			...props.edit,
			...(props.clone ? {id: null, referenceCode: props.edit.code} : {})
		}
	}
})

</script>

<template>
	<UtilDialogCard
		:title
		icon="tag-plus-outline"
	>
		<v-form
			v-model="form"
		>
			<v-card-text class="pa-0 d-flex flex-row">
				<v-sheet
					width="250"
					class="text-center d-flex flex-column align-center ga-3 justify-center"
				>
					<h4>{{ $t('jewelry') + $t('photo') }}</h4>
					<UtilViewUpload
						:width="200"
						:height="200"
						:crop="true"
						:init-view="useImageUrl(submitData.avatarUrl, 200, 200)"
						watermarkText=" "
						@uploaded="args => {
                             submitData.avatarUrl = args
                        }"
					/>
				</v-sheet>
				<div class="flex-fill d-flex flex-column pt-2 pr-2">
					<div class="d-flex flex-row ga-2">
						<v-text-field
							min-width="120"
							max-width="120"
						/>
						<JewelryUtilCategorySelect v-model="categoryIds"/>
					</div>
					<v-sheet>
						<CustomerUtilSelect
							v-model:group="groupCustomer"
							v-model:customer-id="submitData.customerId"
						/>
					</v-sheet>
					<v-sheet
						class="d-flex flex-row align-center ga-2"
					>
						<v-sheet width="275">
							<JewelryUtilMaterialSelect
								v-model:code="submitData.materialCode"
								v-model:level="submitData.netLevel"
							/>
						</v-sheet>
						<div>
							<v-text-field
								max-width="120"
								:label="$t('weightInit')"
								hide-spin-buttons
								type="number"
								v-model="submitData.initWeight"
							></v-text-field>
						</div>
					</v-sheet>
					<!--					<div class="d-flex flex-row align-center ga-2">-->
					<!--						<v-sheet-->
					<!--							width="250"-->
					<!--						>-->
					<!--							<LogicMaterialList #="{materials}">-->
					<!--								<v-select-->
					<!--									:label="$t('material')"-->
					<!--									variant="outlined"-->
					<!--									prepend-inner-icon="mdi-gold"-->
					<!--									class="text-uppercase font-weight-bold"-->
					<!--									item-value="code"-->
					<!--									:rules="[-->
					<!--                                        v => !!v || $t('needToFill')-->
					<!--                                    ]"-->
					<!--									:items="<any[]>materials"-->
					<!--									@click:clear="submitData.netLevel = null"-->
					<!--									v-model="submitData.materialCode"-->
					<!--								></v-select>-->
					<!--							</LogicMaterialList>-->
					<!--						</v-sheet>-->
					<!--						<v-sheet width="150">-->
					<!--							<v-select-->
					<!--								:label="$t('percent')"-->
					<!--								variant="outlined"-->
					<!--								hide-spin-buttons-->
					<!--								:rules="[-->
					<!--                                    v=> !!v || $t('needToFill')-->
					<!--                                ]"-->
					<!--								v-model="submitData.netLevel"-->
					<!--								:items="levels"-->
					<!--							>-->
					<!--								<template #append-inner>-->
					<!--									<span>%</span>-->
					<!--								</template>-->
					<!--							</v-select>-->
					<!--						</v-sheet>-->
					<!--						<v-text-field-->
					<!--							variant="outlined"-->
					<!--							type="number"-->
					<!--							:label="$t('weight')+$t('jewelry')"-->
					<!--							class="font-weight-bold"-->
					<!--							:rules="[-->
					<!--                                    v => !!v || $t('needToFill'),-->
					<!--                                ]"-->
					<!--							reverse-->
					<!--							hide-spin-buttons-->
					<!--							v-model="submitData.initWeight"-->
					<!--							@focusin="$event.target.select()"-->
					<!--						></v-text-field>-->
					<!--					</div>-->
					<v-textarea
						class="text-caption"
						rows="3"
						:label="$t('remark')"
						variant="outlined"
						hide-details
						v-model="submitData.description"
					></v-textarea>
				</div>
			</v-card-text>
		</v-form>
		<template #submit>
			<v-btn
				variant="elevated"
				elevation="5"
				color="success"
				:text="$t('submit')"
				append-icon="mdi-arrow-down"
				:loading="loading"
				@click="onSubmit"
			></v-btn>
		</template>
	</UtilDialogCard>

</template>

<style scoped>

</style>