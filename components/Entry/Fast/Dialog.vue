<script
	setup
	lang="ts"
>

import {JewellerDialog} from "#components";

const prop = defineProps<{
	objRef: any;
}>();
const emit = defineEmits<{
	(e: 'close', ref?: any): void
}>()

const title = 'បង្កើតបញ្ជីរហ័ស' + prop.objRef.jewelry.code;

const loading = ref(false);
const submitData = ref({
	jewelryId: prop.objRef.jewelry.id,
	weightInit: prop.objRef.jewelry.updatedWeight,
	weightJeweller: prop.objRef.jewelry.updatedWeight,
	weightSpare: 0,
	weightUpdate: prop.objRef.jewelry.updatedWeight,
	weightShellUpdate: null,
	note: null,
	photoUrl: null,
	
});
const jewellerIds = ref([]);
const dialog = ref(false);
const component = shallowRef();
const bind = shallowRef({
	event: {},
	prop: {}
})

const photos = ref<string[]>([]);
const loss = computed(() => {
	return Number(submitData.value.weightUpdate - submitData.value.weightInit);
})
const warningColor = (value: number) => {
	const colorRanges = [
		{min: 10, color: 'red-darken-4'},
		{min: 6, color: 'red-darken-2'},
		{min: 2, color: 'red-lighten-1'},
		{min: 1, color: 'red-lighten-4'},
	];
	for (const range of colorRanges) {
		if (value >= range.min) {
			return range.color;
		}
	}
	return;
};
const pickJeweller = () => {
	component.value = JewellerDialog;
	bind.value = {
		prop: {},
		event: {
			close: () => {
				dialog.value = false;
			},
			selected: (jw: any[]) => {
				if (jw) jewellerIds.value = jw
				dialog.value = false;
			}
		},
	}
	dialog.value = true
};
const uploaded = (event: any) => {
	photos.value.push(event);
}
const remove = (event: any, index: number) => {
	photos.value.splice(index, 1);
};
const text = ref<string | null>(null)
const color = ref<string | null>(null)
const validateRange = [
	{max: 5, value: 100},
	{max: 10, value: 250},
	{max: 15, value: 600},
	{max: 30, value: 1000},
	{max: 50, value: 1500},
	{max: 70, value: 3000},
];
const validate = computed(() => {
	const l = Math.abs(loss.value);
	if (!submitData.value.weightUpdate) {
		text.value = 'needInputWeightReturn';
		color.value = 'error'
		return false;
	}
	if (l > 100) {
		text.value = 'lossTooMuch'
		color.value = 'error'
		return false
	}
	for (const range of validateRange) {
		if (submitData.value.weightInit <= range.value) {
			if (l > range.max) {
				text.value = 'thisKindJwLossOverState'
				color.value = 'error'
				return false;
			}
		}
	}
	if (l > 0) {
		if (photos.value.length === 0) {
			text.value = 'needAtLeastPhoto';
			color.value = 'warning'
			return false
		}
		text.value = null
	}
	text.value = null
	color.value = null
	return true;
})
const onSubmit = async () => {
	loading.value = true;
	submitData.value.weightShellUpdate = submitData.value.weightUpdate;
	submitData.value.photoUrl = (photos.value || []).join(';')
	const payload = {
		categoryId: prop.objRef.categoryId,
		jewellerIds: jewellerIds.value.map(j => j.id),
		photoUrls: submitData.value.photoUrl,
		materialCode: prop.objRef.jewelry.materialCode,
		netLevel: prop.objRef.jewelry.netLevel,
		description: 'fastEntry',
		autoClose: true,
		details: [
			{
				...submitData.value
			}
		]
		
	};
	const res = await useEntry().add(payload);
	if (res) {
		emit('close', res)
	}
	loading.value = false
}

</script>

<template>
	<LogicEntryCategory
		:id="objRef.categoryId"
		#default="{entry}"
	>
		<UtilDialogCard
			:title
			icon="lightning-bolt-circle"
			@close="emit('close', null)"
		>
			<template #header>
				<v-chip
					label
					variant="elevated"
					:color="entry.color"
					:text="entry.title"
					:append-icon="entry.icon"
					elevation="5"
				></v-chip>
			</template>
			<template #default>
				<div class="d-flex flex-row ga-2">
					<div>
						<JewelryRecord
							:height="745"
							:jewelry-id="objRef.jewelry.id"
						/>
					</div>
					<div class="d-flex flex-column text-body-2 ga-2">
						<UtilJewelryInformation
							:item="objRef.jewelry"
							:width="365"
							:show-material="true"
							:dialog-image="true"
							:hide-weight="true"
							show-weight-type="update"
						/>
						
						<div class="d-flex flex-row align-center ga-2 mt-2">
							<div>
								<v-text-field
									active
									color="primary"
									variant="solo-filled"
									label="ទម្ងន់ផ្តល់អោយជាង"
									min-width="180"
									prepend-inner-icon="mdi-arrow-bottom-right"
									readonly
									reverse
									:model-value="objRef.jewelry.updatedWeight"
								></v-text-field>
							</div>
							<div>
								<v-text-field
									label="ទម្ងន់ទទួល"
									width="170"
									append-inner-icon="mdi-arrow-u-left-bottom"
									autofocus
									type="number"
									v-model="submitData.weightUpdate"
									@keydown.enter="validate ? onSubmit(): undefined"
								></v-text-field>
							</div>
						</div>
						<div class="d-flex flex-row align-center justify-space-between ga-2 ">
							<div>
								បំរែបំរួល៖
							</div>
							<v-spacer/>
							<span class="text-caption font-weight-bold">{{
									loss > 0 ? $t('over') : loss < 0 ? 'បាត់' : ''
								}}</span>
							<v-sheet
								min-width="60"
								class="text-end"
							>
								<v-chip
									label
									size="small"
									:color="warningColor(Math.abs(loss))"
									variant="flat"
								>{{ Math.abs(loss) }}
								</v-chip>
							</v-sheet>
						</div>
						<div class="d-flex flex-row justify-space-between align-center">
							<v-btn
								rounded
								append-icon="mdi-account"
								:text="$t('jeweller')"
								@click="pickJeweller"
							></v-btn>
							<v-sheet
								max-width="280"
								min-height="70"
								class=" d-flex flex-row flex-wrap align-content-center ga-1"
								v-if="jewellerIds.length > 0"
							>
								<v-chip
									label
									v-for="(j, index) in jewellerIds"
									:key="j.id"
									:text="j.fullName"
									:append-avatar="useImageUrl(j.avatarUrl, 80,80)"
									closable
									@click:close="jewellerIds.splice(index, 1)"
								></v-chip>
							</v-sheet>
							<v-sheet
								v-else
								min-height="70"
								class="pa-2"
							>
								<v-alert
									max-height="50"
									variant="tonal"
									density="compact"
									text="មិនទាន់កំណត់ជាង!"
									type="warning"
								></v-alert>
							</v-sheet>
						</div>
						<div class="pt-3">
							<v-textarea
								rows="2"
								:label="$t('note')"
								hide-details
								v-model="submitData.note"
							></v-textarea>
						</div>
						<v-badge
							location="top"
							color="error"
							icon="mdi-help-rhombus"
							:model-value="text==='needAtLeastPhoto'"
						>
							<UtilUploadMulti
								width="370"
								:height="300"
								:no-select="true"
								@update:uploaded="uploaded"
								@update:remove="remove"
							/>
						</v-badge>
					</div>
				</div>
			</template>
			<template #submit>
				<v-sheet height="40">
					<v-alert
						class="ma-0"
						density="compact"
						:color="color || undefined"
						v-if="!validate"
					>
						<template #prepend>
							<v-icon icon="mdi-help-rhombus-outline"/>
						</template>
						<template #append>
							<span class="text-body-2">{{ $t(text || '') }}</span>
						</template>
					</v-alert>
				</v-sheet>
				<v-btn
					:loading
					:disabled="!validate || loading"
					variant="flat"
					text="submit"
					@click="!loading ? onSubmit():undefined"
				></v-btn>
			</template>
		</UtilDialogCard>
	</LogicEntryCategory>
	<v-dialog
		v-model="dialog"
		width="auto"
		persistent
	>
		<component
			:is="component"
			v-bind="bind.prop"
			v-on="bind.event"
		/>
	</v-dialog>
</template>

<style scoped>

</style>