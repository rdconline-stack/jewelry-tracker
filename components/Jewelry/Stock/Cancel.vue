<script
	setup
	lang="ts"
>
const prop = defineProps<{
	item: any,
	id: number
}>();
const emit = defineEmits<{
	(e: 'close', event: any | null): void
}>();

const refInput = ref()
const loading = ref(false);
const photoList = ref([]);
const submitData = ref({
	id: prop.id,
	action: 'delete',
	jewelryId: prop.item.jewelryId,
	weight: prop.item.currentWeight,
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
	submitData.value.photoUrls = photoList.value.join(';')
	const res = await useInventory().upsertMovement(submitData.value);
	if (res) {
		emit('close', {res: 'null'})
	}
	loading.value = false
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
		min-width="360"
	>
		<v-card-title class="d-flex flex-row ga-2 align-center text-body-1 bg-error">
			<v-icon icon="mdi-delete-variant"/>
			<b>{{ $t('delete') + $t('transferOut') }}</b>
		</v-card-title>
		<v-divider></v-divider>
		<div class="pa-3 d-flex flex-row justify-space-between align-center">
			<span>{{ item.jewelryCode }}</span>
			<v-spacer></v-spacer>
			<UtilMaterialView
				:code="item.materialCode"
				:level="item.netLevel"
			/>
		</div>
		<v-divider></v-divider>
		<v-card-text class="pa-3">
			<div class="d-flex justify-center pb-5">
				<UtilUploadMulti
					:width="400"
					:no-select="true"
					@update:uploaded="uploadedImg"
					@update:remove="onRemovePhoto"
				/>
			</div>
			<v-text-field
				readonly
				ref="refInput"
				:label="$t('weight') +$t('export')"
				type="number"
				hide-spin-buttons
				v-model="submitData.weight"
				@focusin="$event.target.select()"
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
		<v-divider></v-divider>
		<v-card-actions>
			<UtilBtnClose @close="emit('close', null)"/>
			<v-spacer/>
			<UtilBtnSubmit
				@submit="onSubmit"
				:loading
			/>
		</v-card-actions>
	</v-card>
</template>

<style scoped>

</style>