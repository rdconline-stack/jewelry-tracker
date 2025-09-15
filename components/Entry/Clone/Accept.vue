<script
	setup
	lang="ts"
>

import weightWarn from "~/utils/fix/weight-warn";

const props = defineProps<{
	item: any,
	categoryId: number;
}>();
const emit = defineEmits<{
	(e: 'close'): void,
	(e: 'returned', obj: any): void,
}>()
const title = ref($t('accept') + $t('jw') + props.item.jewelryCode);
const icon = ref('arrow-down-right');
const payload = ref<any>({
	entryId: props.item.entryId,
	jewelryId: props.item.jewelryId,
	photoUrl: null,
	note: null,
	weightUpdate: null,
	weightShellUpdate: null,
	isFinished: true,
	isBroken: false,
});
const form = ref();

const weightAcceptRules = ref([
	v => !!v || $t('needInput'),
	v => v >= 1 || $t('needBiggerThan') + '0',
]);

const weightStones = computed(() => sumKeys(Array.from(props.item.stones ?? []), ['weight']))
const balance = computed(() => {
	if (!props.item) return;
	return (props.item.weightInit + weightStones.value) - payload.value.weightUpdate;
})
const warningAlert = ref<'broken' | 'over' | 'common' | false>(false);
const loading = ref(false);
const dialog = ref(false);
const updateIsBroken = () => {
	if (payload.value.isBroken) {
		payload.value.weightUpdate = 0
		payload.value.weightShellUpdate = 0;
	} else {
		payload.value.weightUpdate = null
		payload.value.weightShellUpdate = null;
	}
}
const uploaded = (event: string) => {
	payload.value.photoUrl = event;
}
const submit = async (rq: { photoRq: boolean }) => {
	payload.value.weightShellUpdate = payload.value.weightUpdate;
	const {valid} = await form.value.validate();
	const hasPhoto = !!payload.value.photoUrl;
	const validPhoto = !rq.photoRq || hasPhoto;
	if (!valid || !validPhoto) return;
	else {
		if (payload.value.isBroken) {
			warningAlert.value = 'broken';
			dialog.value = true;
		} else {
			const totalWeight = props.item.weightInit + weightStones.value;
			const lossAmount = Math.abs(balance.value);
			if (weightWarn(totalWeight, lossAmount)) {
				warningAlert.value = 'over';
				dialog.value = true
			} else {
				warningAlert.value = 'common';
				await onSubmit()
			}
		}
	}
};
const onSubmit = async () => {
	loading.value = true;
	try {
		const res = await useEntry().toggleFinishDetail(payload.value)
		if (res) emit('returned', {...res, ...payload.value});
	} catch (err) {
		console.log(err);
	} finally {
		loading.value = false;
		dialog.value = false;
	}
}
</script>

<template>
	<LogicEntryCategory
		:id="categoryId"
		#default="{title:titleEntry,icon: iconEntry, color, entry: entryObj , isPhotoRequired}"
	>
		<v-form ref="form">
			<UtilDialogCard
				:icon
				:title
				@close="emit('close')"
			>
				<template #header>
					<v-chip
						label
						variant="flat"
						:text="titleEntry"
						:color
						:append-icon="iconEntry"
					></v-chip>
				</template>
				<div class="d-flex flex-row ga-1 pa-1">
					<div>
						<JewelryRecord :jewelry-id="item.jewelryId"/>
					</div>
					<v-sheet
						min-width="400"
						max-width="400"
						elevation="2"
						rounded
						class="d-flex flex-column pa-2 ga-2 text-body-2"
					>
						<div>
							<UtilJewelryInformation
								width="auto"
								:item
								:hide-weight="true"
								:show-category="true"
							/>
						</div>
						<div class="d-flex flex-row align-center justify-space-between pa-1">
							<div>{{ $t('imgScale') }}</div>
							<div class="d-flex flex-column justify-center">
								<v-badge
									offset-x="150"
									color="error"
									:model-value="isPhotoRequired && !payload.photoUrl"
								>
									<template #badge>
										<div class="d-flex ga-1">
											<v-icon
												icon="mdi-alert-octagon-outline"
											/>
											<span>{{ $t('photoRequired') }}</span>
										</div>
									</template>
									<UtilViewUpload
										:width="200"
										:height="180"
										:crop="false"
										@uploaded="uploaded"
									/>
								</v-badge>
							</div>
						</div>
						<div class="d-flex flex-row  align-center justify-space-between">
							<pre>ស្ថានភាពគ្រឿង៖</pre>
							<v-btn-toggle
								mandatory
								divided
								border
								v-model="payload.isBroken"
								@update:model-value="updateIsBroken"
							>
								<v-btn
									color="success"
									:value="false"
								>{{ $t('usable') }}
								</v-btn>

								<v-btn
									v-if="entryObj.isRecyclable"
									color="error"
									append-icon="mdi-image-broken-variant"
									:value="true"
								>{{ $t('broken') }}
								</v-btn>
							</v-btn-toggle>
						</div>
						<div>
							<v-text-field
								reverse
								type="number"
								readonly
								hide-details
								variant="solo-filled"
								color="primary"
								prepend-inner-icon="mdi-arrow-right-thick"
								class="font-weight-bold text-primary"
								:model-value="formatNum(item.weightInit)"
							>
								<template #prepend>
									<v-sheet

										min-width="200"
										class="text-body-2 font-weight-bold d-flex flex-row justify-space-between align-center"
									>{{ $t('weightInit') }}
										<v-chip
											v-if="weightStones > 0"
											v-tooltip:top="'ទម្ងន់ត្បូងដាំ'"
											size="small"
											prepend-icon="mdi-diamond"
										>
											: {{ formatNum(weightStones, 'standard', 2, true) }}
										</v-chip>
									</v-sheet>
								</template>
							</v-text-field>
						</div>
						<div>
							<v-text-field
								autofocus
								reverse
								type="number"
								:readonly="payload.isBroken"
								:rules="weightAcceptRules"
								v-model="payload.weightUpdate"
								@keydown.enter.prevent="submit({photoRq: isPhotoRequired})"
							>
								<template #prepend>
									<v-sheet
										min-width="200"
										class="text-body-2 font-weight-bold d-flex flex-row justify-space-between align-center"
									>{{ $t('accept') + $t('weight') }}៖
										<v-chip
											label
											size="small"
											variant="flat"
											:color="balance < 0 ? 'success' : balance > 0 ?'accent': ''"
											:append-icon="balance < 0 ? 'mdi-arrow-up-thick' : balance > 0 ?'mdi-arrow-down-thick': ''"
										>{{ formattedWeight(balance, true) }}
										</v-chip>
									</v-sheet>
								</template>
							</v-text-field>
						</div>
						<div>
							<v-textarea
								:label="$t('remark')"
								rows="2"
								hide-details
								v-model="payload.note"
							></v-textarea>
						</div>
					</v-sheet>
				</div>
				<template #submit>
					<v-btn
						variant="flat"
						color="success"
						append-icon="mdi-arrow-bottom-left-thick"
						:loading="loading && warningAlert == 'common'"
						@click="submit({photoRq: isPhotoRequired})"
					>{{ $t('accept') }}
					</v-btn>
				</template>
			</UtilDialogCard>
		</v-form>
	</LogicEntryCategory>
	<v-dialog
		v-model="dialog"
		width="auto"
		persistent
	>
		<v-card
			v-if="warningAlert == 'broken'"
		>
			<template #prepend>
				<v-avatar
					variant="flat"
					color="error"
					icon="mdi-image-broken-variant"
				></v-avatar>
			</template>
			<template #title>
				<span class="font-weight-bold text-body-1">
					 បញ្ជាក់គ្រឿងខូច ?
				</span>
			</template>
			<template #text>
				<span class="text-medium-emphasis">
					ទម្ងន់គ្រឿងទទួលស្មើសូន្យ ហើយបញ្ជូលទៅជាងកម្ទេច!
				</span>
			</template>
			<template v-slot:actions>
				<v-btn
					@click="dialog = false"
					color="error"
					prepend-icon="mdi-close-box"
				>
					cancel
				</v-btn>
				<v-spacer></v-spacer>

				<v-btn
					:loading="loading "
					variant="flat"
					color="primary"
					prepend-icon="mdi-check"
					@click="onSubmit"
				>
					Ok
				</v-btn>
			</template>
		</v-card>
		<v-card
			v-if="warningAlert == 'over'"
		>
			<template #prepend>
				<v-avatar
					variant="tonal"
					color="accent"
					icon="mdi-scale-unbalanced"
				></v-avatar>
			</template>
			<template #title>
				<span class="font-weight-bold text-body-1">
					 បញ្ជាក់បំរែបរែទម្ងន់ទទួល
				</span>
			</template>
			<template #text>
				<span class="text-medium-emphasis">
					ទម្ងន់គ្រឿងទទួលប្រែប្រួល ខ្លាំង!
				</span>
			</template>
			<template v-slot:actions>
				<v-btn
					@click="dialog = false"
					color="error"
					prepend-icon="mdi-close-box"
				>
					cancel
				</v-btn>
				<v-spacer></v-spacer>

				<v-btn
					:loading
					variant="flat"
					color="primary"
					prepend-icon="mdi-check"
					@click="onSubmit"
				>
					Ok
				</v-btn>
			</template>
		</v-card>
	</v-dialog>
</template>

<style scoped>

</style>