<script
	setup
	lang="ts"
>
import type {Header} from "~/types/type";


const props = defineProps<{
	item: any
}>();
const emit = defineEmits<{
	(e: 'close'): void
}>();
const headers = ref<Header[]>([
	{title: $t('jewelryInfo'), align: 'start', key: 'info', sortable: false},
	{title: $t('spareWeight'), align: 'end', key: 'weightSpare', sortable: false},
	{title: $t('action'), align: 'end', key: 'action', sortable: false},
]);
const spareTransaction = ref<any>(null);
const items = ref<any[]>();
const loading = ref(false);
const dialog = ref(false);
const selectedItem = ref<any>()
const getSpareList = async () => {
	loading.value = true;
	const data = await useEntry().detail({entryId: props.item.id});
	if (data) {
		items.value = data;
		items.value = items.value.filter(it => it.weightSpare > 0);
	}
	loading.value = false;
}
const onSelectToPick = (item: any) => {
	selectedItem.value = item;
	dialog.value = true;
}
const onCloseDialog = async (event: any) => {
	if (event) {
		await getSpareList()
		await spareTransaction.value.getTransaction()
	}
	dialog.value = false;
}
onMounted(async () => {
	await getSpareList();
})
</script>

<template>
	<v-card>
		<v-card-title class="text-body-2 font-weight-bold">
			{{ $t('spareEntry') }}
			{{ item.entryNumber }}
		</v-card-title>
		<v-divider></v-divider>
		<v-card-text class="pa-0 d-flex flex-row flex-row-reverse">
			<v-sheet width="700">
				<v-data-table-virtual
					fixed-header
					:loading="loading"
					:headers="headers"
					:items="items"
					height="500"
				>
					<template #top>
						<div class="d-flex flex-row justify-center py-5 align-center">
							<h4>គ្រឿងដែលអាចផ្តល់ឲ្យជាងបន្ថែមបាន</h4>
						</div>
						<v-divider/>
					</template>
					
					<template #no-data>
						<UtilEmpty
							:title="$t('noData')"
						/>
					</template>
					<template #loading>
						<v-skeleton-loader
							type="table-row@2"
						></v-skeleton-loader>
					</template>
					
					<template #item.info="{item}">
						<v-card
							elevation="0"
							class="text-body-2 d-flex flex-row align-center ga-2 justify-start my-2 pa-0"
						>
							<div>
								<UtilImage
									:height="90"
									:width="100"
									:cover="true"
									:dialog="true"
									:src="item.avatarUrl"
								/>
							</div>
							<div class="d-flex flex-column align-start ga-1 flex-fill">
								
								<div class="font-weight-bold text-indigo">{{ item.jewelryCode }}</div>
								<div class="d-flex flex-row align-center ga-2">
									<span>
										ទំហំ៖<b>{{ item.size }}</b>
									</span>
									<v-chip
										size="small"
										class="font-weight-bold text-indigo"
										v-if="item.grade"
									>{{ item.grade }}
									</v-chip>
								</div>
								<div>ទម្ងន់ដើម៖ <b>{{ item.weightInit }}</b></div>
							</div>
						</v-card>
					</template>
					<template #item.weightSpare="{value}">
						<b class="text-error">{{ formatNum(value) }}</b>
					</template>
					<template #item.action="{item}">
						<v-btn
							text="ផ្តល់បន្ថែម"
							append-icon="mdi-plus-box"
							color="success"
							@click="onSelectToPick(item)"
						></v-btn>
					</template>
				</v-data-table-virtual>
			</v-sheet>
			<v-sheet
				width="800"
				class="pa-1"
			>
				<EntrySpareTransactionSpare
					ref="spareTransaction"
					:entry-id="item.id"
				/>
			</v-sheet>
		</v-card-text>
		<v-divider></v-divider>
		<v-card-actions>
			<v-btn
				:text="$t('close')"
				variant="tonal"
				color="error"
				@click="emit('close')"
			></v-btn>
			<v-spacer></v-spacer>
		</v-card-actions>
	</v-card>
	<div>
		<v-dialog
			v-model="dialog"
			width="auto"
			persistent
		>
			<EntrySpareForm
				:item="selectedItem"
				@close="onCloseDialog"
			/>
		</v-dialog>
	</div>
</template>

<style scoped>

</style>