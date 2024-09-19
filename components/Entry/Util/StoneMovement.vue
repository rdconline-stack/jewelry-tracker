<script
	setup
	lang="ts"
>
import {EntryFormStoneGive, EntryFormStoneRemain, UtilAskToDelete} from "#components";

const prop = defineProps<{
	item: any
}>()
const emit = defineEmits<{
	(e: 'refresh'): void
}>()
const loading = ref(false);

const dialog = ref(false)

const items = computed(() => prop.item)

const componentType = shallowRef();
const eventAndProp = shallowRef<any>({
	prop: {},
	event: {}
})

const stoneId = ref<number | null>(null);

const onAction = (isRemaining: boolean, item: any) => {
	if (isRemaining) {
		componentType.value = EntryFormStoneRemain;
		eventAndProp.value = {
			prop: {
				item: item
			},
			event: {
				close: closeDialog
			}
		}
	} else {
		componentType.value = EntryFormStoneGive;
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

const cancelItem = (item: any) => {
	stoneId.value = item.id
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
	componentType.value = UtilAskToDelete;
	dialog.value = true
}

const onDelete = async () => {
	if (stoneId.value) {
		const res = await useEntry().upsertStone({id: stoneId.value, isDeleted: true});
		if (res) {
			emit('refresh')
		}
	}
	dialog.value = false;
}

const closeDialog = (event: any) => {
	if (event) {
		emit('refresh');
	}
	dialog.value = false;
}

</script>

<template>
	<slot
		:loading="loading"
		:items="items"
		:active="onAction"
		:cancel="cancelItem"
	/>
	<v-dialog
		v-model="dialog"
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