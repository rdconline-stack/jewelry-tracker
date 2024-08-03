<script setup lang="ts">
const emit = defineEmits<{
	(e: 'close', res: any | null): void
}>()
const title = ref($t('createNewStock'))
const icon = ref('mdi-plus-box-outline');
const loading = ref(false);
const form = ref<boolean>(false);
const categories = useState<any>('inventoryCategories');
const materials = useState<any>('materials');
const submitData = ref({
	categoryId: null,
	avatarUrl: null,
	color: null,
	code: null,
	title: null,
	materialCode: null,
	netLevel: null,
	description: null
});
const submit = async () => {
	loading.value = true;
	const res = await useInventory().upsert(submitData.value);
	if (res){
		emit('close', res);
	}
	loading.value = false;
}
</script>

<template>
	<v-form
		v-model="form"
		@submit.prevent="submit"
	>
		<v-card width="400">
			<v-card-title class="text-body-2  d-flex flex-row align-center ga-2">
				<v-icon :icon/>
				<span>{{ title }}</span>
			</v-card-title>
			<v-divider/>
			<v-card-text class="pa-2">
				<div class="d-flex flex-row justify-center align-center pb-4">
					<UtilViewUpload
						@uploaded="args => {
						submitData.avatarUrl= args;
					}"
					/>
				</div>
				<v-text-field
					:label="$t('code')"
					placeholder="កូដគ្រឿង"
					variant="outlined"
					v-model="submitData.code"
				/>
				<v-row dense>
					<v-col cols="5">
						<v-select
							item-value="id"
							variant="outlined"
							:label="$t('category')"
							:items="categories"
							v-model="submitData.categoryId"
							:rules="[
								v => !!v || $t('needToFill')
							]"
						/>
					</v-col>
					<v-col>
						<v-text-field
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
					variant="outlined"
					:label="$t('remark')"
					hide-details
					rows="2"
					v-model="submitData.description"
				/>
			</v-card-text>
			<v-divider/>
			<v-card-actions>
				<v-btn
					:text="$t('close')"
					@click="emit('close', null)"
				/>
				<v-spacer/>
				<v-btn
					:disabled="!submitData.categoryId || !submitData.title"
					:loading
					variant="flat"
					:text="$t('submit')"
					type="submit"
				/>
			</v-card-actions>
		</v-card>
	</v-form>
</template>

<style scoped>

</style>