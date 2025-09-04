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
const uploadImage = (event: any) => {
	submitData.value.photoUrl = event;
}
const pickJeweller = () => {
	component.value = JewellerDialog;
	bind.value = {
		prop: {},
		event: {
			close: () => {
				dialog.value = false;
			}
		},
	}
	dialog.value = true
}
const onSubmit = async () => {
	loading.value = true;
	const payload = {
		categoryId: prop.objRef.categoryId,
		jewellerIds: jewellerIds.value,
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
	jsonLog(payload);
	// const res = await useEntry().add(payload);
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
						<JewelryRecord :jewelry-id="objRef.jewelry.id"/>
					</div>
					<div class="d-flex flex-column text-body-2 ga-1">
						<UtilJewelryInformation
							:item="objRef.jewelry"
							:width="365"
							:show-material="true"
							:dialog-image="true"
							:hide-weight="true"
							show-weight-type="update"
						/>
						<div class="d-flex flex-row align-center justify-space-between mb-2">
							<pre>រូបលើជញ្ជីង៖</pre>
							<UtilViewUpload
								:crop="false"
								@uploaded="uploadImage"
							/>
						</div>
						<div class="d-flex flex-row align-center ga-2">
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
								></v-text-field>
							</div>
						</div>
						<div class="d-flex flex-row justify-space-between ">
							<v-btn
								:text="$t('jeweller')"
								@click="pickJeweller"
							></v-btn>
							<v-sheet
								max-width="280"
								class=" d-flex flex-row flex-wrap align-content-center ga-1"
							>
								<v-chip
									v-for="(j, index) in jewellerIds"
									:key="j.id"
									:text="j.fullName"
									:append-avatar="useImageUrl(j.avatarUrl, 80,80)"
									@click:close="jewellerIds.splice(index, 1)"
								></v-chip>
							</v-sheet>
						</div>
					</div>
				</div>
			</template>
			<template #submit>
				<v-btn
					text="submit"
					@click="onSubmit"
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