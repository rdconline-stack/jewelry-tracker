<script
	lang="ts"
	setup
>
import EntryFormAddMaterialNote from '~/components/Entry/Form/AddMaterialNote.vue'
import UtilAskToDelete from '~/components/Util/AskToDelete.vue'

const dialog = ref(false);
const color = inject<any>('colors');
const item = inject<any>('item');
const items = ref<any[]>([]);
const loading = ref(false);
const selectedItem = ref<any>();
const iconCancel = ref<string>('mdi-undo');
const componentType = shallowRef();
const eventAndProp = shallowRef({
	event: {},
	prop: {}
})
const onGetMaterialList = async () => {
	loading.value = true;
	const fetchItem = await useEntry().materialNotes({entryId: item.id});
	if (fetchItem) {
		items.value = fetchItem
	}
	loading.value = false;
}
const onDialog = (isRemaining: boolean) => {
	componentType.value = EntryFormAddMaterialNote;
	eventAndProp.value = {
		prop: {
			isRemaining: isRemaining
		},
		event: {
			close: onCloseDialog
		}
	}
	dialog.value = true;
};
const onCloseDialog = (event: any) => {
	if (event) {
		onGetMaterialList();
	}
	dialog.value = false
};
const selectToCancel = (item: any) => {
	selectedItem.value = item;
	eventAndProp.value = {
		prop: {
			text: $t('areYouSure') + ' ' + $t('delete') + '?',
			icon: iconCancel.value
		},
		event: {
			confirm: onCancel,
			disprove: onCloseDialog
		}
	}
	componentType.value = UtilAskToDelete;
	dialog.value = true
}
const onCancel = async () => {
	const response = await useEntry().upsertMaterial({
		id: selectedItem.value.id, isDeleted: true
	})
	if (response) {
		
		await onGetMaterialList();
	}
	dialog.value = false;
}

onMounted(async () => {
	await onGetMaterialList();
})
</script>

<template>
	<v-divider></v-divider>
	<!--	button-->
	<v-list-item class="pa-0">
		<v-row
			class="pa-2"
			dense
		>
			<v-col>
				<v-btn
					:color="color?.addMaterial"
					:text="$t('add')"
					append-icon="mdi-arrow-right-box"
					block
					size="large"
					variant="tonal"
					@click="onDialog(false)"
				></v-btn>
			</v-col>
			<v-col>
				<v-btn
					:color="color?.remainMaterial"
					:text="$t('return')"
					append-icon="mdi-arrow-left-box"
					block
					size="large"
					variant="tonal"
					@click="onDialog(true)"
				></v-btn>
			</v-col>
		</v-row>
	</v-list-item>
	<v-divider></v-divider>
	<!--	list-->
	<v-list
		class="pa-0 ma-0 overflow-y-auto"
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
		<!--<editor-fold desc="No data!">-->
		<div>
			<UtilEmpty
				v-if="items.length === 0 && !loading"
				:size="100"
				:title="$t('noData')"
			/>
		</div>
		<!--</editor-fold>-->
		<template
			v-if="items && items.length > 0"
		
		>
			<v-list-item v-for="(item, i) in items">
				<div class="d-flex flex-row justify-space-between align-center border-b ga-1 ">
					<v-sheet
						width="30"
					>{{ i + 1 }}-
					</v-sheet>
					<div class="d-flex flex-column text-caption align-start pb">
						<v-badge
							v-model="item.isRemainingAudit"
							inline
							content=""
						>
							<template #badge>
								<div>
									<span class="mr-1">{{ $t('debris') }}</span>
									<v-icon icon="mdi-recycle"/>
								</div>
							</template>
							
							<v-chip
								:color="item.isRemaining ? color?.remainMaterial : color?.addMaterial"
								:prepend-icon="item.isRemaining ? 'mdi-arrow-down':'mdi-arrow-up'"
								:text="item.isRemaining ? $t('return')  : $t('give')"
								class="font-weight-bold"
								size="small"
								variant="tonal"
							/>
						</v-badge>
						<div class="pa-2">
							<LogicMaterialCategory
								:id=" item.categoryId"
								#default="{title}"
							>
								{{ title }}
							</LogicMaterialCategory>
						</div>
					</div>
					<v-spacer/>
					<v-sheet
						width="150"
						class=""
					>
						<UtilDateView
							
							:date="item.updatedAt"
							class="text-caption"
							format="DD/MM/YYYY hh:mm A"
							:show-day="true"
						/>
					</v-sheet>
					<v-sheet width="80">
						<UtilMaterialView
							:code="item.materialCode"
							:level="item.netLevel"
						/>
					</v-sheet>
					<div>
						<UtilImage
							:cover="true"
							:src="item.photoUrls"
							:dialog="true"
							:height="70"
							:width="70"
						/>
					</div>
					<v-sheet
						width="80"
						class="text-subtitle-1 text-end"
					>
						
						<span
							v-if="item.weight > 0"
						>+</span>{{ item.weight }}
					</v-sheet>
					<UtilNoteView
						:note="item.note"
						:width="120"
					/>
					<v-sheet width="50">
						<v-btn
							:icon="iconCancel"
							variant="text"
							@click="selectToCancel(item)"
						></v-btn>
					</v-sheet>
				</div>
			
			</v-list-item>
		</template>
	</v-list>
	<v-dialog
		v-model="dialog"
		persistent
		width="auto"
	>
		<component
			:is="componentType"
			v-bind="eventAndProp.prop"
			v-on="eventAndProp.event"
		/>
	
	</v-dialog>
</template>

<style scoped>

</style>