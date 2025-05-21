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
		<div
			v-if="status=='pending'"
			class="text-center"
		>
			<UtilLoading/>
		</div>
		<!--<editor-fold desc="No data!">-->
		<template v-else-if="status=='success'">
			<div>
				<UtilEmpty
					v-if="items && items.length === 0"
					:size="100"
					:title="$t('noData')"
				/>
			</div>
			<!--</editor-fold>-->
			<template
				v-if="items && items.length > 0"
			>
				<v-data-table-virtual
					:headers
					:items
					class="text-body-2"
				>
					<template #item.index="{index}">
						<b>{{ index + 1 }}.</b>
					</template>
					<template #item.isRemaining="{value, item}">
						<v-card
							class="d-flex flex-column text-caption align-center py-2 ga-1"
							variant="flat"
							:rounded="false"
							:color="value ? 'purple': 'indigo'"
						>
							<v-icon :icon="value ? 'mdi-arrow-bottom-left-thin-circle-outline' : 'mdi-arrow-top-right-thin-circle-outline'"/>
							<div>{{ value ? 'ទទួលពីជាង' : 'ផ្តល់ឲ្យជាង' }}</div>
						</v-card>
					</template>
					<template #item.categoryId="{value,item}">
						<div class="d-flex flex-column">
							<LogicMaterialCategory
								:id="value"
								#="{material}"
							>
								<div class="text-caption font-weight-bold">{{ material?.title }}</div>
							</LogicMaterialCategory>
						</div>
					
					</template>
				</v-data-table-virtual>
				<!--				<v-list-item v-for="(item, i) in items">-->
				<!--					<div class="d-flex flex-row justify-space-between align-center border-b ga-1 ">-->
				<!--						<v-sheet-->
				<!--							width="30"-->
				<!--						>{{ i + 1 }}- -->
				<!--						</v-sheet>-->
				<!--						<div class="d-flex flex-column text-caption align-start">-->
				<!--							<v-badge-->
				<!--								v-model="item.isRemainingAudit"-->
				<!--								inline-->
				<!--								content=""-->
				<!--							>-->
				<!--								<template #badge>-->
				<!--									<div>-->
				<!--										<span class="mr-1">{{ $t('debris') }}</span>-->
				<!--										<v-icon icon="mdi-recycle"/>-->
				<!--									</div>-->
				<!--								</template>-->
				<!--								-->
				<!--								<v-chip-->
				<!--									:color="item.isRemaining ? color?.remainMaterial : color?.addMaterial"-->
				<!--									:prepend-icon="item.isRemaining ? 'mdi-arrow-down':'mdi-arrow-up'"-->
				<!--									:text="item.isRemaining ? $t('return')  : $t('give')"-->
				<!--									class="font-weight-bold"-->
				<!--									size="small"-->
				<!--									variant="tonal"-->
				<!--								/>-->
				<!--							</v-badge>-->
				<!--							<div class="pa-2">-->
				<!--								<LogicMaterialCategory-->
				<!--									:id="item.categoryId"-->
				<!--									#default="{title}"-->
				<!--								>-->
				<!--									{{ title }}-->
				<!--								</LogicMaterialCategory>-->
				<!--							</div>-->
				<!--						</div>-->
				<!--						<v-spacer/>-->
				<!--						<v-sheet-->
				<!--							class=""-->
				<!--						>-->
				<!--							<UtilUserCreatedByProfile-->
				<!--								:item="item.updatedByProfile"-->
				<!--								:date="item.updatedAt"-->
				<!--								:show-time-ago="true"-->
				<!--							/>-->
				<!--						</v-sheet>-->
				<!--						<v-sheet width="80">-->
				<!--							<UtilMaterialView-->
				<!--								:code="item.materialCode"-->
				<!--								:level="item.netLevel"-->
				<!--							/>-->
				<!--						</v-sheet>-->
				<!--						<div>-->
				<!--							<UtilImage-->
				<!--								:cover="true"-->
				<!--								:src="item.photoUrls"-->
				<!--								:dialog="true"-->
				<!--								:height="70"-->
				<!--								:width="70"-->
				<!--							/>-->
				<!--						</div>-->
				<!--						<v-sheet-->
				<!--							width="80"-->
				<!--							class="text-subtitle-1 text-end mr-2"-->
				<!--						>-->
				<!--							-->
				<!--							{{ item.weight }}-->
				<!--						</v-sheet>-->
				<!--						<UtilNoteView-->
				<!--							-->
				<!--							:note="item.note || ''"-->
				<!--							:width="120"-->
				<!--						/>-->
				<!--						<v-sheet width="50">-->
				<!--							<v-btn-->
				<!--								:icon="iconCancel"-->
				<!--								variant="text"-->
				<!--								@click="selectToCancel(item)"-->
				<!--							></v-btn>-->
				<!--						</v-sheet>-->
				<!--					</div>-->
				<!--				-->
				<!--				</v-list-item>-->
			</template>
		</template>
	</v-list>
	<v-divider/>
	<div
		v-if="items"
		class="d-flex flex-row align-center font-weight-bold text-body-2 pa-1 ga-1"
	>
		<div>{{ $t('total') }}:</div>
		<v-spacer/>
		<div class="d-flex d-flex flex-row align-center pa-2 border-dashed border rounded">
			<v-icon icon="mdi-arrow-top-right-thin"/>
			<span> {{ $t('give') }}:</span>
			<v-chip
				variant="text"
				class="font-weight-bold text-body-1 text-indigo"
			>{{ sumArray(items.filter(item => !item.isRemaining), 'weight') }}
			</v-chip>
		</div>
		<div class="d-flex d-flex flex-row align-center pa-2 border-dashed border rounded">
			<v-icon icon="mdi-arrow-bottom-left-thin"/>
			<span> {{ $t('return') }}:</span>
			<v-chip
				variant="text"
				class="font-weight-bold text-body-1 text-error"
			>{{ sumArray(items.filter(item => item.isRemaining), 'weight') }}
			</v-chip>
			<v-chip
				variant="flat"
				size="small"
				color="orange"
				prepend-icon="mdi-recycle-variant"
			> {{ $t('mix') + $t('debris') }}:<b>{{
					sumArray(items.filter(item => item.isRemainingAudit), 'weight')
				}}</b>
			</v-chip>
		</div>
	</div>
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