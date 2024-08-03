<script setup lang="ts">
const prop = defineProps<{
	id: number
}>()

const title = ref('stockInformation')
const icon = ref('mdi-information-outline');
const loading = ref(false);
const form = ref<boolean>(false);
const categories = useState<any>('inventoryCategories');
const materials = useState<any>('materials');
const isEdit = ref(false);
const submitData = ref({
	id: prop.id,
	categoryId: null,
	avatarUrl: null,
	code: null,
	title: null,
	materialCode: null,
	netLevel: null,
	description: null
});
const submit = async () => {
	loading.value = true;
	await useInventory().upsert(submitData.value);
	isEdit.value = !isEdit.value
	loading.value = false;
}
const fetchInfo = async () => {
	loading.value = true
	const data = await useInventory().findById({
		id: prop.id
	});
	if (data) {
		submitData.value.code = data.code;
		submitData.value.title = data.title;
		submitData.value.avatarUrl = data.avatarUrl;
		submitData.value.categoryId = data.categoryId;
		submitData.value.materialCode = data.materialCode;
		submitData.value.netLevel = data.netLevel;
		submitData.value.description = data.description;
	}
	loading.value = false
}
watchEffect(() => {
	if (isEdit.value) {
		title.value = 'editStock'
	} else {
		title.value = 'stockInformation'
	}
})
onMounted(async () => {
	await fetchInfo()
})
</script>

<template>
	<v-form
		:disabled="loading"
		v-model="form"
		@submit.prevent="submit"
	>
		<v-card width="400" border elevation="0">
			<v-card-title
				class="text-body-2  d-flex flex-row align-center ga-2 py-2"
				:class="{'bg-indigo-lighten-4 font-weight-bold': isEdit}"
			>
				<v-icon :icon/>
				<span>{{ $t(title) }}</span>
				<v-spacer/>
				<v-btn
					v-if="!isEdit"
					icon="mdi-pencil-box"
					variant="text"
					size="small"
					@click="isEdit = !isEdit"
				/>
				<v-btn
					v-if="isEdit"
					variant="flat"
					size="small"
					icon="$complete"
					color="success"
					:text="$t('edit')"
					type="submit"
				/>
			
			</v-card-title>
			<v-divider/>
			<v-card-text class="pa-2">
				<v-card elevation="0" :disabled="!isEdit" class="d-flex flex-row justify-center align-center pb-4">
					<UtilViewUpload
						:init-view="useImageUrl(submitData.avatarUrl || '', 200, 0)"
						@uploaded="args => {
							submitData.avatarUrl= args;
						}"/>
				</v-card>
				<v-text-field
					class="text-uppercase"
					:label="$t('code')"
					placeholder="កូដគ្រឿង"
					variant="outlined"
					v-model="submitData.code"
					:readonly="!isEdit"
				/>
				<v-row dense>
					<v-col cols="5">
						<v-select
							item-value="id"
							variant="outlined"
							:label="$t('category')"
							:items="categories"
							v-model="submitData.categoryId"
							:readonly="!isEdit"
							:rules="[
								v => !!v || $t('needToFill')
							]"
						/>
					</v-col>
					<v-col>
						<v-text-field
							class="font-weight-bold"
							:readonly="!isEdit"
							variant="outlined"
							:label="$t('title')"
							v-model="submitData.title"
							:rules="[
								v => !!v || $t('needToFill')
							]"
						/>
					</v-col>
				</v-row>
				<v-row dense>
					<v-col cols="6">
						<v-select
							class="text-uppercase"
							:readonly="!isEdit"
							item-value="code"
							variant="outlined"
							:label="$t('material')"
							:items="materials"
							v-model="submitData.materialCode"
							clearable
							@click:clear="submitData.netLevel= null"
						/>
					</v-col>
					<v-col cols="6">
						<v-text-field
							:readonly="!isEdit"
							:disabled="!submitData.materialCode"
							variant="outlined"
							:label="$t('netLevel')"
							type="number"
							hide-spin-buttons
							suffix="%"
							v-model="submitData.netLevel"
							:rules="[
								v => v > 0 || $t('cannotSmallerThan') + '1',
								v => v <= 100 || $t('cannotBiggerThan') + '100'
							]"
						/>
					</v-col>
				</v-row>
				<!--				<v-row dense>-->
				<!--					<v-col cols="6">-->
				<!--						<v-text-field-->
				<!--							readonly-->
				<!--							suffix="pcs"-->
				<!--							variant="outlined"-->
				<!--							:label="$t('quantity')"-->
				<!--							type="number"-->
				<!--							hide-spin-buttons-->
				<!--							v-model="submitData.quantity"-->
				<!--							@focusin="$event.target.select()"-->
				<!--						/>-->
				<!--					</v-col>-->
				<!--					<v-col cols="6">-->
				<!--						<v-text-field-->
				<!--							readonly-->
				<!--							suffix="Tl"-->
				<!--							variant="outlined"-->
				<!--							:label="$t('weight')"-->
				<!--							type="number"-->
				<!--							hide-spin-buttons-->
				<!--							v-model="submitData.weight"-->
				<!--							@focusin="$event.target.select()"-->
				<!--						/>-->
				<!--					</v-col>-->
				<!--				</v-row>-->
				<v-sheet height="10"></v-sheet>
				<v-textarea
					:readonly="!isEdit"
					variant="outlined"
					:label="$t('remark')"
					hide-details
					rows="2"
					v-model="submitData.description"
				/>
			</v-card-text>
		</v-card>
	</v-form>
</template>

<style scoped>

</style>