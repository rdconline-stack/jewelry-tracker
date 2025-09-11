<script
	setup
	lang="ts"
>
const prop = defineProps<{
	item: any,
	weightCutBalance: number
}>();
const emit = defineEmits<{
	(e: 'close', res?: any): void
}>()
const title = ref('កាត់គ្រឿងនីមួយៗ');
const icon = ref('ticket');
const payload = ref<any>({
	id: prop.item.id,
	status: 'cut',
	note: null,
	photoUrls: null,
	weightResult: null,
});

const notes = ref<string[]>(['ពុកគ្រឿង', 'ចាក់មកមិនមានគ្រឿង', 'ដាច់', 'ខុសទឹក'])
const resetNote = ref<any>();
const weightValidate = ref(
	[
		v => !!v ? true : $t('needInput'),
		v => (v > 0 && payload.value.status === 'cut') ? true : $t('needBiggerThan') + '0'
	]
);
const form = ref<any>(null);
const refInputWeight = ref();
const balanceAfter = computed(() => {
	const cutBalance = Number(prop.weightCutBalance ?? 0);
	const resultWeight = Number(payload.value.weightResult ?? 0);
	return -(cutBalance + resultWeight);
});
const updateStatus = () => {
	if (payload.value.status === 'cut') {
		payload.value.weightResult = null;
		payload.value.note = null;
		resetNote.value = null;
		refInputWeight.value.focus()
	} else if (payload.value.status === 'broken') {
		payload.value.weightResult = 0;
	}
}
const loading = ref(false);
const submit = async () => {
	loading.value = true;
	const {valid} = await form.value.validate();
	let shouldSubmit = false;
	if (valid) {
		if (payload.value.status === 'cut') {
			shouldSubmit = true;
		} else if (payload.value.status === 'broken' && payload.value.note) {
			shouldSubmit = true;
		}
		if (shouldSubmit) {
			const res = await useCast().submitDetail(payload.value);
			if (res) emit('close', res);
		}
	}

	loading.value = false;
};

</script>

<template>
	<UtilDialogCard
		:title
		:icon
		color="success"
		@close="emit('close')"
	>
		<template #default>
			<div class="d-flex flex-row align-start">
				<div>
					<PrintElementOrder
						:is-print="false"
						:item
						keyId="jewelryId"
					/>
				</div>
				<v-form ref="form">
					<div class="d-flex flex-column ga-3 pa-2 text-body-2">
						<div class="d-flex flex-row justify-space-between align-center">
							<pre>ស្ថានភាពគ្រឿង៖</pre>
							<v-btn-toggle
								border
								divided
								mandatory
								v-model="payload.status"
								@update:model-value="updateStatus"
							>
								<v-btn
									color="success"
									value="cut"
								>ប្រើប្រាស់បាន
								</v-btn>
								<v-btn
									color="error"
									append-icon="mdi-image-broken-variant"
									value="broken"
								>{{ $t('broken') }}
								</v-btn>
							</v-btn-toggle>
						</div>
						<div class="d-flex flex-row justify-space-between align-center">
							<pre>រូបថតកាត់៖</pre>
							<UtilViewUpload
								:width="200"
								:height="150"
								:crop="true"
								@uploaded="value => {
										payload.photoUrls = value
								}"
							/>
						</div>

						<v-text-field
							active
							color="primary"
							ref="refInputWeight"
							:readonly="payload.status=='broken'"
							autofocus
							max-width="330"
							reverse
							:label="$t('weight')"
							type="number"
							v-model.number="payload.weightResult"
							:rules="weightValidate"
							@keydown.enter.prevent="!loading ? submit(): undefined"
						>
							<template #prepend>
								<v-sheet
									width="115"
									class="font-weight-bold text-body-2 text-error"
								>{{ formattedWeight(Number(balanceAfter), true) }}
								</v-sheet>
							</template>
						</v-text-field>
						<UtilNoteEasy
							v-if="payload.status =='broken'"
							:notes
							:required="(payload.status === 'broken')"
							v-model="payload.note"
						/>
					</div>
				</v-form>
			</div>
		</template>
		<template #submit>
			<v-btn
				variant="elevated"
				:text="$t('cut')"
				:loading
				@click="!loading ? submit(): undefined"
			>{{ $t('cut') }}
			</v-btn>
		</template>
	</UtilDialogCard>
</template>

<style scoped>

</style>