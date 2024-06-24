<script setup lang="ts">
import EntryFormAddStoneNote from "~/components/Entry/Form/AddStoneNote.vue"
import UtilAskToDelete from "~/components/Util/AskToDelete.vue"

const item = inject<any>('item')
const color = inject<any>('colors');
const dialog = ref(false);
const stoneMap = useState<any>('stoneMap')
const items = ref<any[]>([]);
const loading = ref(false);

const activeComponent = shallowRef();
const selectedItem = ref<any>(null);
const eventAndProp = shallowRef<any>({
	prop: {},
	event: {}
})
const onDialog = (isRemaining: boolean) => {
	eventAndProp.value = {
		prop: {
			isRemaining: isRemaining
		},
		event: {
			close: closeDialog
		}
	}
	activeComponent.value = EntryFormAddStoneNote
	dialog.value = true;
}
const closeDialog = (event: any) => {
	if (event) {
		getStoneEntry();
	}
	dialog.value = false;

}
const getStoneEntry = async () => {
	loading.value = true;
	const fetchItem = await useEntry().stoneNotes({entryId: item.id});
	if (fetchItem) {
		items.value = fetchItem
	}
	loading.value = false;
};
const cancelItem = (item: any) => {
	selectedItem.value = item;
	eventAndProp.value = {
		prop: {
			text: `${$t('areYouSure')} ${$t('delete')}?`,
			icon: 'mdi-alert-octagon-outline',
			type: 'warning'
		},
		event: {
			confirm: onDelete,
			disprove: closeDialog,
		}
	};
	activeComponent.value = UtilAskToDelete;
	dialog.value = true
}
const onDelete = async () => {
	if (selectedItem.value) {
		const res = await useEntry().upsertStone({id: selectedItem.value.id, isDeleted: true});
		if (res) {
			await getStoneEntry();
		}
		dialog.value = false;
	}

}
onMounted(async () => {
	await getStoneEntry();
})
</script>

<template>
	<v-divider></v-divider>
	<v-list-item class="pa-0">
		<v-row dense class="pa-2">
			<v-col>
				<v-btn
					block
					:text="$t('add')"
					size="large"
					variant="elevated"
					append-icon="mdi-arrow-up-box"
					:color="color.addStone"
					@click="onDialog(false)"
				></v-btn>
			</v-col>
			<v-col>
				<v-btn
					block
					size="large"
					:text="$t('return')"
					variant="elevated"
					append-icon="mdi-arrow-down-box"
					:color="color.remainStone"
					@click="onDialog(true)"
				></v-btn>
			</v-col>
		</v-row>
	</v-list-item>
	<v-divider></v-divider>
	<v-list height="500" class="pa-0 overflow-y-auto">
		<v-overlay
			:model-value="loading"
			contained
		>
			<v-skeleton-loader
				width="850"
				height="68"
				type="list-item-two-line@2"
			>
			</v-skeleton-loader>
		</v-overlay>
		<template v-if="items.length === 0 && !loading">
			<div>
				<UtilEmpty
					:title="$t('noData')"
					:size="100"
				/>
			</div>
		</template>
		<template v-if="items && items.length > 0" v-for="(item, i) in items">
			<v-list-item class="text-body-2">
				<template #default>
					<div class="d-flex text-body-2 flex-row align-center justify-space-between">
						<v-sheet width="20">{{ i + 1 }}-</v-sheet>
						<v-sheet width="100" class="text-center">
							<v-chip
								class="font-weight-bold"
								variant="elevated"
								elevation="5"
								:text="item.isRemaining ? $t('return')  : $t('give')"
								:prepend-icon="item.isRemaining ? 'mdi-arrow-down':'mdi-arrow-up'"
								:color="item.isRemaining ? color.remainStone:color.addStone"
							></v-chip>
							<div class="py-2 font-weight-bold">{{item.jewelryCode}}</div>
						</v-sheet>
						<v-sheet width="70">
							{{ stoneMap[item?.stoneTypeId].name }}
						</v-sheet>
						<UtilDateView
							class="text-caption"
							format="DD/MM/YYYY hh:mm a"
							:date="item.updatedAt"
							:show-day="true"
						/>
						<UtilImage
							:width="70"
							:height="70"
							:src="item.photoUrl"
							:dialog="true"
							:cover="true"
						/>
						<v-sheet width="70">{{ item.length }}mm</v-sheet>
						<v-sheet width="70" class="text-end">
							<strong
								class="text-indigo"
								:class="!item.isRemaining ? 'text-error': ''"
							>
								<span v-if="item.isRemaining">+</span>
								<span v-if="!item.isRemaining">-</span>
								{{ item.weight }}
							</strong>
						</v-sheet>
						<UtilNoteView
							:width="120"
							:note="item.note"
						/>
						<div class="text-end">
							<v-btn
								color="warning"
								icon="mdi-undo"
								variant="text"
								@click="cancelItem(item)"
							></v-btn>
						</div>
					</div>
				</template>
			</v-list-item>
			<v-divider></v-divider>
		</template>
	</v-list>
	<v-dialog
		width="auto"
		persistent
		v-model="dialog"
	>
		<component
			:is="activeComponent"
			v-bind="eventAndProp.prop"
			v-on="eventAndProp.event"
		/>
	</v-dialog>

</template>

<style scoped>

</style>