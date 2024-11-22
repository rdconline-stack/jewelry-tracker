<script
	setup
	lang="ts"
>
const prop = defineProps<{
	item: any
}>();
const emit = defineEmits<{
	(e: 'close', event: any | null): void
}>();

const refInput = ref()
const loading = ref(false);
const photoList = ref([])
const submitData = ref({
	id: prop.item.id,
	action: 'accept',
	jewelryId: prop.item.jewelryId,
	weight: prop.item.updatedWeight,
	photoUrls: '',
	note: null,
})
const uploadedImg = (event: any) => {
	photoList.value.push(event);
}

const onRemovePhoto = (event: string) => {
	photoList.value.splice(photoList.value.indexOf(event), 1)
}
const onSubmit = async () => {
	loading.value = true;
	submitData.value.photoUrls = photoList.value.join(';');
	console.log(prop.item)
	const res = await useInventory().upsertMovement(submitData.value);
	if (res) {
		emit('close', {res: 'null'})
	}
	loading.value = false;
};
const warningWeight = computed(() => {
	const balance = submitData.value.weight - prop.item.currentWeight;
	if (balance > 0) {
		return `${$t('over') + $t('weightInit')}`
	} else if (balance < 0) {
		return `${$t('below') + $t('weightInit')}`
	} else {
	
	}
	return null
})
onMounted(() => {
	refInput.value.focus();
})
</script>

<template>
	<v-card
		min-width="800"
	>
		<v-card-title class="d-flex flex-row ga-2 align-center text-body-1">
			<v-icon icon="mdi-arrow-down"/>
			<b>{{ $t('import') }}</b>
		</v-card-title>
		<v-divider></v-divider>
		<v-row
			dense
			no-gutters
		>
			<v-col cols="6">
				<div class="pa-3 d-flex flex-row justify-space-between align-center">
					<span>{{ item.code }}</span>
					<v-spacer></v-spacer>
					<UtilMaterialView
						:code="item.materialCode"
						:level="item.netLevel"
					/>
				</div>
				<div class="pa-3 d-flex flex-row justify-space-between align-center">
					<span>{{ $t('weight') + $t('export') }}:</span>
					<v-spacer></v-spacer>
					<b>{{ item.updatedWeight }}</b>
				</div>
				<h4 class="pa-3">{{ $t('photo') + $t('export') }}</h4>
				<UtilImgGrid :photo-urls="item.photoUrls"/>
			</v-col>
			<v-col cols="6">
				<v-card-text class="pa-3 pl-0">
					<div class="d-flex justify-center pb-5">
						<UtilUploadMulti
							:width="400"
							:no-select="true"
							@update:uploaded="uploadedImg"
							@update:remove="onRemovePhoto"
						/>
					</div>
					<v-text-field
						ref="refInput"
						:label="$t('weight') +$t('import')"
						type="number"
						hide-spin-buttons
						@focusin="$event.target.select()"
						v-model="submitData.weight"
						hide-details
					>
					
					</v-text-field>
					<v-alert
						color="error"
						variant="tonal"
						v-if="warningWeight"
						class="my-2 text-body-2"
						density="compact"
					
					>{{ warningWeight }}
					</v-alert>
					<div
						v-else
						class="my-2"
					></div>
					<v-textarea
						v-model="submitData.note"
						:label="$t('note')"
						hide-details
					/>
				</v-card-text>
			</v-col>
		</v-row>
		<v-divider></v-divider>
		<v-card-actions>
			<UtilBtnClose @close="emit('close', null)"/>
			<v-spacer/>
			<UtilBtnSubmit
				:disabled="photoList.length == 0 || !submitData.weight"
				:loading
				@submit="onSubmit"
			/>
		</v-card-actions>
	</v-card>
</template>

<style scoped>

</style>