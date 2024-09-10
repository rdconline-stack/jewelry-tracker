<script
	setup
	lang="ts"
>

definePageMeta({
	layout: false,
	
})

const id = computed(() => Number(useRoute().params.id));

/*
    DATA DECLARATION
 */
const entryFormData = ref(await useEntry().findById({entryId: id.value}));
const entryDetails = ref<any[]>(await useEntry().detail({entryId: entryFormData.value.id}));
const entryCategory = (await useEntryCategory().map()).value[entryFormData.value.categoryId];
const editData = ref({
	inputChanged: false,
	photos: [],
	remark: null
});
provide('entryFormData', entryFormData);
provide('entryDetails', entryDetails);
provide('entryCategory', entryCategory);
/*
    UTILITY ACTION DATA
 */
const pickDialog = ref(false);

const loading = ref(false);
const sliceIndex = ref(-1);


const pickingItem = ref<any>({
	infoItem: {},
	id: null,
	weightInit: null,
	weightSpare: 0,
	weightJeweller: null,
	note: null
});

const dialog = ref(false);

const onPickItem = (item: any, slice: number = -1) => {
	sliceIndex.value = slice;
	pickingItem.value = {...item};
	pickingItem.value.jewelryId = item.jewelryId || item.id;
	pickingItem.value.jewelryCode = item.jewelryCode || item.code;
	pickingItem.value.weightInit = (item.weightInit || item.updatedWeight || item.initWeight);
	pickingItem.value.weightSpare = item.weightSpare || 0;
	pickingItem.value.weightJeweller = (item.weightJeweller || item.updatedWeight || item.weightInit);
	pickingItem.value.note = item.note;
	pickDialog.value = true;
}

/*
    FUNCTION DECLARATION
 */
const isMaterialValid = (item: any) => {
	let valid = true;
	if (entryCategory?.isMaterialStrict) {
		valid = (
			(
				(!entryFormData.value.materialCode || (entryFormData.value.materialCode === item.materialCode)) &&
				(!entryFormData.value.netLevel || (
					(item.netLevel >= entryFormData.value.netLevel - entryCategory.strictTolerant) &&
					(item.netLevel <= entryFormData.value.netLevel + entryCategory.strictTolerant)
				))
			)
		);
	}
	return valid;
}
const isPicked = (event: any) => {
	return entryDetails.value.some((element: any) => {
		return element.jewelryId === event.id;
	})
};
const isPickable = (item: any) => {
	return isMaterialValid(item) && !isPicked(item);
}

const onDeleteItem = async (item: any) => {
	loading.value = true;
	const res = await useEntry().upsertDetail({
		entryId: entryFormData.value.id,
		jewelryId: item.jewelryId,
		isDeleted: true
	});
	if (res) {
		entryDetails.value = await useEntry().detail({entryId: entryFormData.value.id});
	}
	loading.value = false;
}
const onAdd = async () => {
	loading.value = true;
	const res = await useEntry().upsertDetail({
		entryId: entryFormData.value.id,
		jewelryId: pickingItem.value.jewelryId,
		weightInit: pickingItem.value.weightInit,
		weightSpare: pickingItem.value.weightSpare,
		weightJeweller: pickingItem.value.weightJeweller,
		note: pickingItem.value.note,
		photoUrl: pickingItem.value.photoUrl
	})
	loading.value = false;
	if (res) {
		pickDialog.value = false;
		entryDetails.value = await useEntry().detail({entryId: entryFormData.value.id});
	}
}


const saveEditingData = async () => {
	loading.value = true;
	const res = await useEntry().edit({
		id: entryFormData.value.id,
		remark: editData.value.remark,
		photoUrls: editData.value.photos.join(';')
	});
	loading.value = false;
	if (res) {
		entryFormData.value = await useEntry().findById({entryId: id.value});
	}
}
const setEditData = () => {
	editData.value.photos = entryFormData.value.photoUrls.split(';').filter((p: string) => p);
	editData.value.remark = entryFormData.value.remark;
	editData.value.inputChanged = false;
}


</script>

<template>
	<suspense>
		<v-card>
			<template v-if="entryCategory">
				<!--<editor-fold desc="Header">-->
				<EntryFormToolbar
					title="editEntry"
					:entry-number="entryFormData.entryNumber"
				/>
				<!--</editor-fold>-->
				<div class="d-flex flex-row">
					<!--<editor-fold desc="Detail to pick">-->
					<div class="flex-fill ">
						<JewelryTableAvailable
							ref="availableRef"
						>
							<template
								#action="{item}"
								v-if="entryFormData.isDeletable"
							>
								<v-btn
									variant="elevated"
									elevation="5"
									:text="$t('add')"
									:disabled="!isPickable(item)"
									color="warning"
									append-icon="mdi-arrow-bottom-right-thick"
									@click="onPickItem(item)"
								></v-btn>
							</template>
						</JewelryTableAvailable>
						<v-dialog
							persistent
							width="auto"
							v-model="pickDialog"
						>
							<template v-slot:default>
								<EntryFormPickJewelry
									:title="$t('addMoreJewelry')"
									:item="pickingItem"
									:is-photo-required="entryCategory.isPhotoRequired"
									v-model:weight-jeweller="pickingItem.weightJeweller"
									v-model:note="pickingItem.note"
									v-model:photoUrl="pickingItem.photoUrl"
									@update:weight-jeweller="pickingItem.weightSpare = pickingItem.weightInit - pickingItem.weightJeweller"
									:loading="loading"
									@cancel="pickDialog = false"
									@add="onAdd"
								/>
							</template>
						
						</v-dialog>
					</div>
					<!--</editor-fold>-->
					<v-sheet
						width="820"
						border
						class="pr-0"
					
					>
						<JewelryTablePicked
							@edit="onPickItem(entryDetails[$event], $event)"
							:minus-height="180"
						>
							<template #action="{item}">
								<v-btn
									v-tooltip="'ចុចដើម្បីដកចេញពីកញ្ចប់'"
									color="error"
									variant="tonal"
									prepend-icon="mdi-backup-restore"
									class="text-caption"
									:loading="loading"
									v-if="entryFormData.isDeletable"
								>
									{{ $t('remove') }}
									<v-menu activator="parent">
										<v-card min-width="250">
											<v-alert
												variant="tonal"
												color="error"
												density="compact"
												border="end"
											>
												<template #text>
													<v-list-item
														class="ma-0"
													>
														<v-list-item-title class="font-weight-bold">
															{{ $t('remove') }}?
														</v-list-item-title>
														<v-list-item-subtitle>{{
																item.jewelryCode
															}}
														</v-list-item-subtitle>
													</v-list-item>
												</template>
											</v-alert>
											<v-card-actions>
												<v-btn
													:text="$t('cancel')"
												/>
												<v-spacer/>
												<v-btn
													append-icon="mdi-backup-restore"
													color="error"
													variant="elevated"
													elevation="5"
													:text="$t('OK')"
													@click="onDeleteItem(item)"
												/>
											</v-card-actions>
										</v-card>
									</v-menu>
								</v-btn>
								<span
									title="blank"
									v-else
								>&nbsp;</span>
							</template>
							<template #bottom>
								<v-btn
									block
									text="កែប្រែពត៏មាន"
									@click="dialog=true"
								/>
							
							</template>
						</JewelryTablePicked>
						<v-overlay
							:model-value="loading"
							class="align-center justify-center"
						>
							<v-progress-circular indeterminate></v-progress-circular>
						</v-overlay>
					</v-sheet>
				</div>
			</template>
			<template v-else>
				<div>error</div>
			</template>
			<v-dialog
				width="auto"
				v-model="dialog"
				persistent
			>
				<EntryFormUpdateInfo
					:item="entryFormData"
					@close="dialog=false"
				>
					<template #action>
						<v-btn
							variant="flat"
							color="indigo"
							prepend-icon="mdi-note-edit-outline"
							@click="saveEditingData"
						>
							{{ $t('edit') }}
						</v-btn>
					</template>
				</EntryFormUpdateInfo>
			</v-dialog>
		</v-card>
		<template #fallback>
			Loading...
		</template>
	</suspense>
</template>


<style scoped>

</style>