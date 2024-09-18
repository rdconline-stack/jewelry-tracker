<script
	setup
	lang="ts"
>
import UtilAskToDelete from "~/components/Util/AskToDelete.vue"
import {useSum} from "@vueuse/math";
import {EntryFormStoneGive, EntryFormStoneRemain} from "#components";

const item = inject<any>('item')
const color = inject<any>('colors');
const dialog = ref(false);
const stoneMap = useState<any>('stoneMap')
const items = ref<any[]>([]);
const entryDetails = ref<any[]>([]);
const loading = ref(false);
const detailPanel = ref<number[]>([]);
const activeComponent = shallowRef();
const selectedItem = ref<any>(null);
const eventAndProp = shallowRef<any>({
	prop: {},
	event: {}
})
const onAction = (isRemaining: boolean, item: any) => {
	selectedItem.value = item
	if (isRemaining) {
		activeComponent.value = EntryFormStoneRemain;
		eventAndProp.value = {
			prop: {
				item: item
			},
			event: {
				close: closeDialog
			}
		}
	} else {
		activeComponent.value = EntryFormStoneGive;
		eventAndProp.value = {
			prop: {
				item: item
			},
			event: {
				close: closeDialog
			}
		}
	}
	dialog.value = true;
}
const closeDialog = (event: any) => {
	if (event) {
		fetchDetail();
	}
	dialog.value = false;
	
}
const fetchDetail = async () => {
	loading.value = true;
	const fetchItem = await useEntry().detail({entryId: item.id});
	if (fetchItem) {
		entryDetails.value = fetchItem
	}
	loading.value = false;
};
const fetchStoneByEntryId = async () => {
	loading.value = true;
	const fetchItem = await useEntry().stoneNotes({entryId: item.id});
	if (fetchItem) {
		items.value = fetchItem;
		entryDetails.value.forEach(edt => {
			edt.stones = items.value.filter(it => edt.jewelryId === it.jewelryId);
			edt.weightStoneAdded = useSum(edt.stones.filter((st: any) => !st.isRemaining).map((st: any) => st.weight)).value;
			edt.weightStoneRemains = useSum(edt.stones.filter((st: any) => st.isRemaining).map((st: any) => st.weight)).value;
		})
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
			await fetchStoneByEntryId();
		}
		dialog.value = false;
	}
	
}
onMounted(async () => {
	await fetchDetail();
	await fetchStoneByEntryId();
})
</script>

<template>
	<v-data-table-virtual :items="entryDetails"></v-data-table-virtual>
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