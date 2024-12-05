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
	action: 'insert',
	jewelryId: prop.item.jewelryId,
	weight: prop.item.currentWeight,
	photoUrls: '',
	note: null,
	metadata: {
		targetTransfer: null
	}
});

const positions = await useStaff().positionList();
const positionFilter = ref(2);
const staffs = await useStaff().list();
const availablePosition = [...new Set(staffs.value.map(item => item.positionId))];
const positionViewFilter = computed(() => positions.value.filter(item => availablePosition.includes(item.id)))
const officer = computed(() => {
	let filteredStaff = staffs.value;
	if (staffs.value && staffs.value.length > 0) {
		
		if (positionFilter.value) {
			filteredStaff = filteredStaff.filter(item => item.positionId == positionFilter.value);
		}
	}
	return filteredStaff
});

const selectedOfficer = ref()
const uploadedImg = (event: any) => {
	photoList.value.push(event);
}

const onRemovePhoto = (event: string) => {
	photoList.value.splice(photoList.value.indexOf(event), 1)
}
const onSubmit = async () => {
	loading.value = true;
	submitData.value.photoUrls = photoList.value.join(';');
	submitData.value.metadata.targetTransfer = selectedOfficer.value[0]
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
		<v-card-title class="d-flex flex-row ga-2 align-center text-body-1">
			<v-icon icon="mdi-arrow-up"/>
			<b>{{ $t('export') }}</b>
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
		<v-card-text class="pa-3 d-flex flex-row ga-2">
			<div>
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
			</div>
			<div>
				<v-sheet max-width="350">
					<v-slide-group
						show-arrows
						v-model="positionFilter"
						mandatory
					>
						<v-slide-group-item
							v-for="position in positionViewFilter"
							:value="position.id"
							#="{ isSelected, toggle, selectedClass }"
						>
							<v-btn
								:color="isSelected ? 'indigo' : 'white'"
								class="ma-1 my-2"
								rounded
								@click="toggle"
							>
								{{ position.title }}
							</v-btn>
						</v-slide-group-item>
					</v-slide-group>
				</v-sheet>
				<v-list
					density="compact"
					height="492"
					class="ma-0 pa-0"
					border
					mandatory
					v-model:selected="selectedOfficer"
				>
					<v-list-item
						v-for="office in  officer"
						:title="office.fullName"
						:prepend-avatar="office.avatarUrl"
						:value="office"
					>
						<template #prepend>
							<v-avatar size="50">
								<UtilImage :src="office.avatarUrl"/>
							</v-avatar>
						</template>
					</v-list-item>
				</v-list>
			</div>
		</v-card-text>
		<v-divider></v-divider>
		<v-card-actions>
			<UtilBtnClose @close="emit('close', null)"/>
			<v-spacer/>
			<UtilBtnSubmit
				:disabled="photoList.length == 0 || !submitData.weight"
				@submit="onSubmit"
				:loading
			/>
		</v-card-actions>
	</v-card>
</template>

<style scoped>

</style>