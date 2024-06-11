<script lang="ts" setup>
const dialog = ref(false);
const dialogDeleted = ref(false);
const isRemainingSelected = ref(false);
const color = inject<any>('colors');
const item = inject<any>('item');
const items = ref<any[]>([]);
const loading = ref(false);
const onGetMaterialList = async () => {
	loading.value = true;
	const fetchItem = await useEntry().materialNotes({entryId: item.id});
	if (fetchItem) {
		items.value = fetchItem
	}
	loading.value = false;
}
onMounted(async () => {
	await onGetMaterialList();
})
const onDialog = (isRemaining: boolean) => {
	dialog.value = true;
	isRemainingSelected.value = isRemaining;
};
const onCloseDialog = (event: any) => {
	if (event) {
		onGetMaterialList();
	}
	dialog.value = false
};
const onCancel = async (item: any) => {
	await useEntry().upsertMaterial({
		id: item.id, isDeleted: true
	})
	dialogDeleted.value = false;
	await onGetMaterialList();
}

</script>

<template>
	<v-divider></v-divider>
	<!--	button-->
	<v-list-item class="pa-0">
		<v-row class="pa-2" dense>
			<v-col>
				<v-btn
					:color="color?.addMaterial"
					:text="$t('add')"
					append-icon="mdi-arrow-up-box"
					block
					size="large"
					variant="elevated"
					@click="onDialog(false)"
				></v-btn>
			</v-col>
			<v-col>
				<v-btn
					:color="color?.remainMaterial"
					:text="$t('return')"
					append-icon="mdi-arrow-down-box"
					block
					size="large"
					variant="elevated"
					@click="onDialog(true)"
				></v-btn>
			</v-col>
		</v-row>
	</v-list-item>
	<v-divider></v-divider>
	<!--	list-->
	<v-list
		class="pa-0 overflow-y-auto"
		height="500"
	>
		<v-overlay
			:model-value="loading"
			contained
		>
			<v-skeleton-loader
				height="68"
				type="list-item-two-line@2"
				width="850"
			>
			</v-skeleton-loader>
		</v-overlay>
		<v-divider></v-divider>
		<template v-if="items.length === 0 && !loading">
			<div>
				<UtilEmpty
					:size="100"
					:title="$t('noData')"
				/>
			</div>
		</template>
		<template
			v-for="(item, i) in items"
			v-if="items && items.length > 0"
		>
			<v-list-item>
				<template #default>
					<v-row align="center" justify="space-between" dense>
						<v-col cols="5">
							<div class="d-flex flex-row justify-space-around align-center text-capitalize">
								<div>{{ i + 1 }}-</div>
								<div>
									<v-chip
										:color="item.isRemaining ? color?.remainMaterial:color?.addMaterial"
										:prepend-icon="item.isRemaining ? 'mdi-arrow-down':'mdi-arrow-up'"
										:text="item.isRemaining ? $t('return')  : $t('give')"
										class="font-weight-bold"
										size="small"
										variant="elevated"
									></v-chip>
								</div>
								<UtilDateView
									:date="item.updatedAt"
									class="text-caption"
									format="DD/MM/YYYY hh:mm a"
								/>
							</div>
						
						</v-col>
						<v-col cols="2">
							<UtilMaterialView
								:code="item.materialCode"
								:level="item.netLevel"
							/>
						</v-col>
						<v-col>
							<UtilImage
								:dialog="true"
								:height="60"
								:src="item.photoUrls"
								:width="80"
							/>
						</v-col>
						<v-col>
							<div class="text-subtitle-1 font-weight-bold"><span
								v-if="item.weight > 0">+</span>{{ item.weight }}
							</div>
						</v-col>
						<v-col>
							<UtilNoteView
								:note="item.note"
								:width="120"
							/>
						</v-col>
						<v-col class="text-end">
							<v-menu
								location="left"
							>
								<template v-slot:activator="{props}">
									<v-btn
										icon="mdi-dots-vertical-circle-outline"
										v-bind="props"
										variant="text"
									></v-btn>
								</template>
								<template #default>
									<v-list class="pa-0" density="compact" variant="text">
										<v-dialog v-model="dialogDeleted" persistent width="auto">
											<template v-slot:activator="{props}">
												<v-list-item
													base-color="error"
													class="text-body-2"
													v-bind="props"
												>
													<template #append>
														{{ $t('delete') }}
													</template>
													<template #prepend>
														<v-icon>mdi-delete</v-icon>
													</template>
												</v-list-item>
											</template>
											<template v-slot:default>
												<UtilAskToDelete
													:text="$t('areYouSure') + ' ' + $t('delete')+'?'"
													@confirm="onCancel(item)"
													@disprove="dialogDeleted = false"
												/>
											</template>
										</v-dialog>
										<v-divider></v-divider>
									</v-list>
								</template>
							</v-menu>
						</v-col>
					</v-row>
				</template>
			</v-list-item>
			<v-divider></v-divider>
		</template>
	</v-list>
	<div>
		<v-dialog
			v-model="dialog"
			persistent
			width="auto"
		>
			<EntryFormAddMaterialNote
				:is-remaining="isRemainingSelected"
				@close="onCloseDialog"
			/>
		</v-dialog>
	</div>
</template>

<style scoped>

</style>