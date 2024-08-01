<script setup lang="ts">
const prop = defineProps<{
	id: number;
}>()
const emit = defineEmits<{
	(e: 'close', item: any | null): void
}>()
const title = ref('importIntoStock');
const icon = ref('mdi-arrow-down');
const loading = ref(false);
const form = ref(false);
const submitData = ref({
	id: prop.id,
	photoUrls: null,
	invoiceNumber: null,
	quantity: null,
	weight: null,
	description: null
});
const submit = async () => {
	loading.value = true
	const res = await useInventory().importStock(submitData.value);
	if (res){
		emit('close', res);
	}
	loading.value = false
}
</script>

<template>
	<v-form
		v-model="form"
		@submit.prevent="submit"
	>
		<v-card width="380">
			<v-card-title class="text-body-2 bg-indigo d-flex flex-row ga-2 align-center">
				<v-icon :icon/>
				<b>{{ $t(title) }}</b>
			</v-card-title>
			<v-card-text class="pa-2">
				<div class="text-center d-flex justify-center pb-5">
					<UtilViewUpload
						@uploaded="args => {
						submitData.photoUrls = args
					}"
					/>
				</div>
				<v-text-field
					:label="$t('invoiceNumber')"
					variant="outlined"
					v-model="submitData.invoiceNumber"
				/>
				<v-row class="pb-5" dense no-gutters>
					<v-col>
						<v-text-field
							suffix="pcs"
							:label="$t('quantity')"
							variant="outlined"
							hide-spin-buttons
							v-model="submitData.quantity"
							type="number"
							:rules="[
							v => !!v || $t('needToFill'),
							v => v > 0 || $t('cannotSmallerThan') + '0'
						]"
						></v-text-field>
					</v-col>
					<v-sheet width="10"/>
					<v-col>
						<v-text-field
							suffix="Tl"
							:label="$t('weight')"
							variant="outlined"
							hide-spin-buttons
							v-model="submitData.weight"
							type="number"
							:rules="[
							v => !!v || $t('needToFill'),
							v => v > 0 || $t('cannotSmallerThan') + '0'
						]"
						></v-text-field>
					</v-col>
				</v-row>
				<v-textarea
					variant="outlined"
					rows="2"
					:label="$t('remark')"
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
					:disabled="!form"
					variant="flat"
					:loading
					:text="$t('import')"
					type="submit"
				/>
			</v-card-actions>
		</v-card>
	</v-form>
</template>

<style scoped>

</style>