<script
	setup
	lang="ts"
>
const props = defineProps<{
	item: any
}>();
const emit = defineEmits<{
	(e: 'close', item?: any): void;
}>();
const {data, status} = await useLazyAsyncData('inventory-holders', () => useMaterial().listHolder(true))
const loading = ref(false);
const form = ref<boolean>(false);
const selectedHolder = ref<any[]>([])
const holders = computed(() => {
	if (status.value === 'success') {
		return data.value?.filter((item: any) => item.isActive)
	}
	return []
})

const submitData = ref<any>({
	photoUrls: null,
	materialId: null,
	quantity: 0,
	toUserId: null,
	note: null
});


const onSubmit = async () => {
	loading.value = true;
	submitData.value.materialId = props.item.id;
	if (selectedHolder.value && selectedHolder.value.length > 0) {
		submitData.value.toUserId = selectedHolder.value[0]
	}
	const res = await useMaterial().createTransferMaterial(submitData.value);
	if (res) {
		emit('close', submitData.value);
	}
	loading.value = false;
}
</script>

<template>
	<UtilDialogCard
		:title="$t('transferOut')"
		icon="upload"
		@close="emit('close')"
	>
		<v-form
			v-model="form"
		>
			<div class="d-flex flex-row">
				<v-data-iterator
					:items-per-page="holders ? holders.length : 0"
					:items="holders"
					:loading="status == 'pending'"
					v-model="selectedHolder"
					item-value="userId"
					select-strategy="single"
				>
					<template #loader>
						<v-sheet
							width="515"
							min-height="500"
							class="justify-center align-center d-flex flex-column"
						>
							
							<UtilLoading/>
						</v-sheet>
					</template>
					<template #default="{items, isSelected, toggleSelect}">
						<v-sheet
							width="515"
							max-height="500"
							class=" d-flex flex-row flex-wrap align-content-start pa-1 ga-1 overflow-y-auto"
						>
							<template v-for="holder in items">
								<v-card
									@click="toggleSelect(holder)"
									rounded
									width="120"
									height="120"
									:class="isSelected(holder) ? 'bg-green-lighten-5' : 'text'"
									:elevation="isSelected(holder) ? 3 : 0"
									:border="!isSelected(holder)"
									class="d-flex flex-column ga-2 justify-center align-center text-body-2"
								>
									<v-avatar
										variant="tonal"
										size="60"
										class="border"
										:icon="holder.raw.avatarUrl ? undefined : 'mdi-account-circle-outline'"
										:image="holder.raw.avatarUrl ? useImageUrl(holder.raw.avatarUrl, 100, 100): undefined"
									/>
									<div>{{ holder.raw.fullName || 'Unknown' }}</div>
								</v-card>
							</template>
						</v-sheet>
					</template>
				</v-data-iterator>
				<div
					class="pa-3 flex-fill d-flex flex-column ga-2"
				>
					<div class="pb-5 d-flex justify-center">
						<UtilViewUpload
							:crop="true"
							@uploaded="args => {
		                        submitData.photoUrls = args
		                    }"
						/>
					</div>
					<div class="text-body-2 ">{{ $t('current') + ' ' + $t('stock') }}៖ <b class="text-indigo">{{
							formatNum(item.quantity)
						}}</b>
					</div>
					<div>
						<v-text-field
							prepend-inner-icon="mdi-weight"
							type="number"
							:label=" $t('weight')+ ' ' +$t( 'transferOut')"
							:rules="[
								(v: number) => v > 0 || $t('needBiggerThan') + ' 0',
								(v: number) => v <= item.quantity || $t('cannotBiggerThan') + ` ${item.quantity}`
							]"
							reverse
							@focusin="$event.target.select()"
							hide-spin-buttons
							v-model="submitData.quantity"
						></v-text-field>
					</div>
					<div>
						<v-textarea
							rows="2"
							hide-details
							:label="$t('note')"
							v-model="submitData.note"
						></v-textarea>
					</div>
				</div>
			</div>
		</v-form>
		<template #submit>
			<v-btn
				@click="onSubmit"
				variant="elevated"
				elevation="5"
				:disabled="!form || selectedHolder.length == 0 || loading"
				:text="$t('submit')"
				:loading="loading"
				type="submit"
			></v-btn>
		</template>
	</UtilDialogCard>
</template>

<style scoped>

</style>