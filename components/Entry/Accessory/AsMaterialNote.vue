<script
	lang="ts"
	setup
>
import UtilAskToDelete from '~/components/Util/AskToDelete.vue'
import {EntryFormAddMaterialNote} from "#components";
import type {Header} from "~/types/type";

const dialog = ref(false);
const color = inject<any>('colors');
const item = inject<any>('item');
const selectedItem = ref<any>();
const iconCancel = ref<string>('mdi-undo');
const componentType = shallowRef();
const eventAndProp = shallowRef({
	event: {},
	prop: {}
});

const {
	data: items,
	status,
	refresh
} = await useLazyAsyncData(`materialBy${item.id}`, () => useEntry().materialNotes({entryId: item.id}))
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
const headers: readonly Header[] = [
	{
		title: $t('index'),
		key: 'index',
		width: 20,
		sortable: false,
	},
	{
		title: $t('status'),
		key: 'isRemaining',
		sortable: true,
		width: 135,
		align: 'center',
	},
	{
		title: $t('material'),
		key: 'categoryId',
		sortable: false,
		width: 150,
	},
	{
		title: $t('weight'),
		key: 'weight',
		sortable: false,
		width: 80,
		align: 'end',
	},
	{
		title: $t('holder') + '/' + $t('date'),
		key: 'updatedByProfile',
		sortable: false,
		width: 200,
		align: 'center',
	},
	{
		title: $t('note'),
		key: 'note',
		sortable: false,
		align: 'center',
		width: 220,
	},
	{
		key: 'cancel',
		sortable: false,
		align: 'end',
		width: 35
	}
]
const res = defineModel<any>('res', {
	default: null
})
const onCloseDialog = (event: any) => {
	if (event) {
		res.value = event
		refresh();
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
		id: selectedItem.value.id,
		isDeleted: true
	})
	if (response) {
		await refresh()
		res.value = response;
	}
	dialog.value = false;
}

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
					append-icon="mdi-arrow-top-right-thin-circle-outline"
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
					append-icon="mdi-arrow-bottom-left-thin-circle-outline"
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
	<!--<editor-fold desc="No data!">-->
	<!--</editor-fold>-->
	<v-data-table-virtual
		height="590"
		fixed-header
		hover
		:headers
		:items="items || []"
		:loading="status=='pending'"
		class="text-body-2"
	>
		<template #loading>
			<UtilLoading/>
		</template>
		<template #no-data>
			<UtilEmpty
				color="warning"
				:opacity="80"
				:text="$t('noData')"
			/>
		
		</template>
		<template #item.index="{index}">
			<b>{{ index + 1 }}.</b>
		</template>
		<template #item.isRemaining="{value}">
			<v-card
				class="d-flex fill-height flex-column justify-center text-caption align-center py-2 ga-1"
				variant="flat"
				:rounded="false"
				:color="value ? 'purple': 'indigo'"
			>
				<v-icon :icon="value ? 'mdi-arrow-bottom-left-thin-circle-outline' : 'mdi-arrow-top-right-thin-circle-outline'"/>
				<div>{{ value ? 'ទទួលពីជាង' : 'ផ្តល់ឲ្យជាង' }}</div>
			</v-card>
		</template>
		<template #item.categoryId="{value,item}">
			<div class="d-flex flex-column align-start">
				<LogicMaterialCategory
					v-if="value"
					:id="value"
					#="{material}"
				>
					<v-badge
						offset-x="-7"
						color="transparent"
						:model-value="item.isRemainingAudit"
					>
						<div class="text-caption font-weight-bold">{{ material?.title }}</div>
						
						<template #badge>
							<v-chip
								v-if="item.isRemainingAudit"
								size="small"
								color="blue-grey"
								variant="flat"
								text="កម្ទេច"
								append-icon="mdi-recycle-variant"
							/>
						</template>
					</v-badge>
				</LogicMaterialCategory>
				<UtilMaterialView
					size="small"
					:code="item.materialCode"
					:level="item.netLevel"
				/>
			</div>
		
		</template>
		<template #item.updatedByProfile="{item,value}">
			<div class="d-flex justify-center">
				<UtilUserCreatedByProfile
					:item="value"
					:date="item.updatedAt"
					:show-time-ago="true"
				/>
			</div>
		</template>
		<template #item.weight="{value}">
			<div>{{ formatNum(value) }}</div>
		</template>
		<template #item.note="{item}">
			<div class="d-flex flex-row ga-1 justify-center">
				<UtilImage
					width="80"
					:cover="false"
					:dialog="true"
					:src="item.photoUrls"
				/>
				<UtilNoteView
					:height="64"
					:note="item.note || ''"
				/>
			</div>
		</template>
		<template #item.cancel="{item}">
			<v-btn
				text="cancel"
				size="small"
				rounded
				variant="tonal"
				@click="selectToCancel(item)"
			></v-btn>
		</template>
		<template #bottom>
			<v-divider/>
			<div
				class="d-flex flex-row align-center font-weight-bold text-body-2 pa-1 ga-1 pl-5"
			>
				<div>{{ $t('total') }}:</div>
				<v-spacer/>
				<div class="d-flex d-flex flex-row align-center pa-2 border-dashed border rounded">
					<v-icon icon="mdi-arrow-top-right-thin"/>
					<span> {{ $t('give') }}:</span>
					<v-chip
						variant="text"
						class="font-weight-bold text-body-1 text-indigo"
					>{{ items ? sumArray(items.filter(item => !item.isRemaining), 'weight') : undefined }}
					</v-chip>
				</div>
				<div class="d-flex d-flex flex-row align-center pa-2 border-dashed border rounded">
					<v-icon icon="mdi-arrow-bottom-left-thin"/>
					<span> {{ $t('return') }}:</span>
					<v-chip
						variant="text"
						class="font-weight-bold text-body-1 text-error"
					>{{ items ? sumArray(items.filter(item => item.isRemaining), 'weight') : undefined }}
					</v-chip>
					<v-chip
						variant="flat"
						size="small"
						color="orange-darken-4"
						prepend-icon="mdi-recycle-variant"
					> {{ $t('mix') + $t('debris') }}:<b>{{
							items ? sumArray(items.filter(item => item.isRemainingAudit), 'weight') : undefined
						}}</b>
					</v-chip>
				</div>
			</div>
		</template>
	</v-data-table-virtual>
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