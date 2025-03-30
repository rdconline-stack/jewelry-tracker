<script
	setup
	lang="ts"
>

import {useArrayFilter} from "@vueuse/core";

const prop = defineProps<{
	item: any
}>();

const emit = defineEmits<{
	(e: 'close', res: any | null): void
}>()

const type = ref<'piece' | 'whole' | null>(null);

const reasons = computed(() => {
	if (type.value === 'whole') {
		return ['ខុសទឹក', 'ពុកគ្រឿង', 'ខូចមិនអាចប្រទាក់បាន'];
	} else
		return ['ពុកនៅពុម្ភ', 'ចាក់មកបាត់ផ្នែកខ្លះ', 'ខូចនៅជាង']
});
const photos = ref<any[]>([]);
const uploadImage = (event: any) => {
	photos.value.push(event);
}
const removeImage = (event: any) => {
	if (photos.value && photos.value.length > 0) {
		photos.value = useArrayFilter(photos.value, (value: any) => value != event).value;
	}
}


const submitData = ref<any>({
	jewelry_id: prop.item.id,
	note: null,
	avatarUrl: null
});
const loading = ref(false);
const dialog = ref(false)
const onSubmit = async () => {
	loading.value = true;
	if (photos.value && photos.value.length > 0) {
		submitData.value.avatarUrl = '';
		photos.value.forEach(value => {
			submitData.value.avatarUrl += `${value};`
		})
	}
	let res = null
	if (type.value == 'piece') {
		res = await useJewelry().createPiece(submitData.value)
	}
	if (type.value == 'whole') {
		res = await useJewelry().setBroken(submitData.value);
	}
	if (res) {
		emit('close', res)
	}
	loading.value = false;
	dialog.value = false
};

const validateBroken = computed(() => {
	if (prop.item.updatedWeight <= 0) {
		return false
	} else if (prop.item.updatedWeight > 0) {
		return !useMenu().checkKey('jewelry:broken-whole');
	}
})
</script>

<template>
	<UtilDialogCard
		icon="gesture-spread"
		:title="$t('separateToComplement')"
		@close="emit('close', null)"
	>
		<template #default>
			<div class="d-flex flex-row align-start ga-1">
				<div>
					<EntryUtilDetailHistory
						v-if="item.id"
						:jewelry-id="item.id"
						:height="755"
						:show-entry="true"
						:show-filter="false"
					>
					</EntryUtilDetailHistory>
				</div>
				<v-sheet
					border
					rounded
					class="d-flex flex-column pa-3 ga-2"
				>
					<UtilJewelryInformation
						:item
						:width="365"
						:show-material="true"
						:dialog-image="true"
						:hide-weight="false"
						show-weight-type="update"
					/>
					<v-sheet
						width="370"
						class=" d-flex flex-row justify-space-between align-center text-body-2"
					>
						<div>{{ $t('typeBroken') }}:</div>
						<v-btn-toggle
							v-model="type"
							divided
							border
							mandatory
						>
							<v-btn
								:disabled="item.manufacturingStageStatus === 'BROKEN'"
								color="purple-lighten-4"
								value="piece"
								append-icon="mdi-image-broken"
							>{{ $t('piece') }}
							</v-btn>
							<v-btn
								:disabled="validateBroken || item.manufacturingStageStatus !== 'BROKEN'"
								color="red"
								value="whole"
								append-icon="mdi-car-brake-alert"
							>{{ $t('whole') }}
							</v-btn>
						</v-btn-toggle>
					</v-sheet>
					<div>
						<v-alert
							v-if="validateBroken"
							color="error"
							class="text-caption"
							density="compact"
							icon="mdi-alert-circle"
						>ចំណាំ៖ បើចង់បង្កើតខូចទាំងស្រុងតម្រូវទូទាត់ទម្ងន់គ្រឿងរួចសិន
						</v-alert>
						<v-alert
							v-if="item.manufacturingStageStatus !== 'BROKEN' && useMenu().checkKey('jewelry:broken-whole')"
							color="error"
							class="text-caption"
							density="compact"
							icon="mdi-alert-circle"
						>ចំណាំ៖ ខូចទាំងស្រុងបានលុះត្រាគ្រឿងដើមខូច!
						</v-alert>
					</div>
					<div>
						<UtilReasons
							v-model:value="submitData.note"
							:reasons
							:disabled="!type"
						/>
					</div>
					<v-alert
						border
						variant="tonal"
						color="warning"
						density="compact"
						class="text-body-2"
					>ទាមទារដាក់រូប(អាចជាក្រដាស់ប្រទាក់គ្រឿងខ្វះ ឫ ជ័រ ផ្សេងៗ)
					</v-alert>
					<UtilUploadMulti
						:disabled="!type"
						:height="280"
						:no-select="true"
						@update:uploaded="uploadImage"
						@update:remove="removeImage"
					/>
				</v-sheet>
			</div>
		</template>
		<template #submit>
			<v-btn
				:disabled="!type || !submitData.note || photos.length ==0"
				@click="dialog = true"
				append-icon="mdi-floppy"
				variant="flat"
				text="submit"
			/>
		</template>
	</UtilDialogCard>
	<v-dialog
		v-model="dialog"
		width="auto"
		persistent
	>
		<UtilConfirmDialog
			v-model:loading="loading"
			@cancel="dialog = false"
			@confirm="onSubmit"
		>
			<div
				class="pa-2"
				v-if="type=='piece'"
			>
				<v-alert
					icon="mdi-tag-plus"
					border="start"
					color="deep-orange-darken-4"
					variant="tonal"
				>
					<div class="d-flex flex-row align-center">
						បញ្ជាក់បង្កើតគ្រឿងខ្វះបនែ្ថមទៅលើគ្រឿង
						<v-chip class="font-weight-bold">{{ item.code }}</v-chip>
						?
					</div>
				
				</v-alert>
			</div>
			<div
				class="pa-3"
				v-if="type=='whole'"
			>
				<div class="d-flex flex-row align-center mb-2">
					បញ្ជាក់បង្កើតគ្រឿងខូចទាំងស្រុង
					<v-chip class="font-weight-bold">{{ item.code }}</v-chip>
					?
				</div>
				<v-alert
					icon="mdi-car-brake-alert"
					border="start"
					color="red"
					variant="tonal"
				>
					គ្រឿងនេះខាងក្លាយជាគ្រឿងខូចមិនអាចប្រើប្រាស់បាន!
				</v-alert>
			</div>
		</UtilConfirmDialog>
	</v-dialog>
</template>

<style scoped>

</style>