<script setup lang="ts">
import type {ListCast} from "~/types/cast";
import {CastFormRemnantById, CastUtilBackwardDetail} from "#components";

const prop = defineProps<{
	item: ListCast
}>();
const emit = defineEmits<{
	(e: 'close', res: any | null): void;
}>()
const icon = ref('mdi-tray-arrow-down');
const title = ref($t('remnantFromCast'))
const res = ref(null);
const loading = ref(false);
const dialog = ref(false);
const serverItems = ref<any[]>()
const fetchRemnant = async () => {
	loading.value = true
	const data = await useCast().listRemnantById(prop.item.id);
	if (data) {
		serverItems.value = data;
	}
	loading.value = false;
};
const componentType = shallowRef();
const eventComponent = shallowRef({
	prop: {},
	event: {}
})
const addRemnant = () => {
	componentType.value = CastFormRemnantById;
	eventComponent.value = {
		prop: {
			id: prop.item.id
		},
		event: {
			close: closeDialog
		}
	}
	dialog.value = true
}
const closeDialog = (event: any) => {
	if (event) {
		res.value = event;
		fetchRemnant();
	}
	dialog.value = false
}
const onCancel = (item: any) => {
	componentType.value = CastUtilBackwardDetail;
	eventComponent.value = {
		prop: {
			icon: 'mdi-alert-box',
			title: $t('areYouSure') + ' ?',
			note: $t('delete') + $t('weight') + $t('remnantFromCast'),
			type: 'warning'
		},
		event: {
			cancel: closeDialog,
			confirm: async () => {
				const res = await useCast().upsertRemnant({
					id: item.raw.id,
					isDeleted: true,
				})
				dialog.value = false
				if (res) {
					await fetchRemnant();
				}
			}
		}
	}
	dialog.value = true
}
onMounted(async () => {
	await fetchRemnant();
})
</script>

<template>
	<v-card
		width="550"
	>
		<v-card-title class="text-body-2 font-weight-bold d-flex flex-row align-center ga-2">
			<v-icon
				:icon
			/>
			<span>{{ title }}</span>
			<v-spacer></v-spacer>
			<span>{{ $t('castNumber') }}៖</span>
			<v-chip color="indigo" class="font-weight-bold">{{ item.remark }}</v-chip>
		</v-card-title>
		<v-divider/>
		<div class="pa-1">
			<v-btn
				class="font-weight-bold"
				height="45"
				:text="$t('return')"
				append-icon="mdi-arrow-down"
				variant="tonal" block
				@click="addRemnant"
			/>
		</div>
		<v-divider/>
		<v-data-iterator
			:items="serverItems"
			:loading="loading"
		>
			<template #no-data>
				<v-list height="580">
					<UtilEmpty
						image="/empty.png"
						:text="$t('noData') + ' !'"
					/>
				</v-list>
			</template>
			<template #loader>
				<v-list height="580">
					<v-skeleton-loader
						type="list-item-two-line@2"
					/>
				</v-list>
			</template>
			<template #default="{items}">
				<v-list
					height="580"
					class="pa-0"
				>
					<v-list-item class="border-b" v-for="(item, index) in items">
						<div class="d-flex flex-row align-center justify-space-between ga-2">
							<v-sheet width="25">{{ index + 1 }}.</v-sheet>
							<div>
								<UtilImage
									:height="70"
									:width="80"
									:src="item.raw.photoUrls"
									:cover="true"
									:dialog="true"
								/>
							</div>
							<UtilDateView
								:date="item.raw.updatedAt"
								format="DD/MM/YY hh:mm A"
								:show-day="true"
							/>
							<UtilUserCreatedByProfile
								:width="140"
								:item="item.raw.updatedByProfile"
							/>
							<v-chip variant="tonal">+{{ item.raw.weightRemnant }}</v-chip>
							<v-btn
								color="error"
								variant="text"
								icon="mdi-close-circle-outline"
								@click="onCancel(item)"
							/>
						</div>
					</v-list-item>
				</v-list>
			</template>
		</v-data-iterator>
		<v-divider/>
		<v-card-actions>
			<v-btn
				:text="$t('close')"
				@click="emit('close', res)"
			/>
			<v-spacer/>
		</v-card-actions>
	</v-card>
	<v-dialog
		v-model="dialog"
		persistent
		width="auto"
	>
		<component
			:is="componentType"
			v-on="eventComponent.event"
			v-bind="eventComponent.prop"
		/>
	</v-dialog>
</template>

<style scoped>

</style>