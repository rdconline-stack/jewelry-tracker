<script setup lang="ts">
import type {ActionButton} from "~/types/type";

definePageMeta({
	middleware: "protected"
});

const route = useRoute();
const id: number = parseInt(<string>route.params.holder);
const account: any = ref(null);
const items = ref<any[]>([]);
const loading = ref(false)
const dialog = ref(false);
const dialogAddStock = ref(false);
const dialogTransferOut = ref(false);
const dialogTransferOutDetail = ref(false);
const dialogTransferAccept = ref(false);
const selectedData = ref<any>();
const toggleButton = ref(0)
const selectedTypeForm = ref<'ADD' | 'EDIT'>();
const accountActionButtons = ref<ActionButton[]>([
	{
		title: $t('table') + ' ' + $t('transferOut'),
		icon: 'mdi-transfer-up',
		showBadge: false,
		onClick() {
			navigateTo(`transfer`)
		}
	},
	{
		title: $t('accept') + ' ' + $t('return'),
		icon: 'mdi-transfer-down',
		showBadge: false,
		onClick() {
			navigateTo(`return`)
		}
	},
	{
		title: $t('create') + ' ' + $t('stock'),
		icon: 'mdi-view-grid-plus-outline',
		color: 'success',
		showBadge: false,
		onClick() {
			selectedTypeForm.value = 'ADD';
			dialog.value = true;
		}
	},
]);
const actionMaterialButtons = ref<ActionButton[]>([
	{
		title: 'បន្ថែមស្តុក',
		icon: 'mdi-import',
		showBadge: false,
		onClick() {
			dialogAddStock.value = true;
		}
	},
	{
		title: 'ផ្ទេរចេញ',
		icon: 'mdi-transfer-up',
		showBadge: false,
		onClick() {
			dialogTransferOut.value = true;
		}
	},
	{
		title: 'កែប្រែ',
		showBadge: false,
		icon: 'mdi-note-edit-outline',
		onClick() {
			dialog.value = true;
			selectedTypeForm.value = 'EDIT';
		}
	}
]);
const categoryMap = await useMaterial().categoryCategoryMap();
const getMaterialInventory = async () => {
	loading.value = true
	const data = await useMaterial().listInventoryMaterial(true, {userId: id});
	if (data) {
		items.value = data.value;
	}
	loading.value = false;
}
const onSelectItem = (item: any) => {
	selectedData.value = item;
};
const closeTransferAccept = async () => {
	dialogTransferAccept.value = false;
	await getMaterialInventory();
}
onMounted(async () => {
	const accountId = route.params.holder;
	await useMaterial().listHolder();
	if (accountId === 'me') {
		account.value = useState<any>('holderMap').value[parseInt(<string>useState<any>('authProfile').value.id)];
	} else {
		account.value = useState<any>('holderMap')?.value[id];
	}
	await getMaterialInventory();
})

</script>

<template>
	<v-card elevation="0">
		<v-card-text class="d-flex flex-row pa-0">
			<div class="flex-fill">
				<div v-if="account" class="d-flex bg-orange-lighten-4 flex-row align-center pa-2">
					<v-spacer></v-spacer>
					
					<v-btn-group
						variant="elevated"
						density="comfortable"
						class="font-weight-bold"
						divided
						mandatory
						v-model="toggleButton"
					>
						<v-btn
							class="font-weight-bold"
							v-for="action in accountActionButtons"
							:color="action.color"
							:text="action.title"
							@click="action.onClick()"
						>
							<template #append>
								<v-badge v-if="action.showBadge" dot color="error" floating>
									<v-icon>{{ action.icon }}</v-icon>
								</v-badge>
								<v-icon v-else> {{ action.icon }}</v-icon>
							</template>
						</v-btn>
					</v-btn-group>
				</div>
				<v-divider></v-divider>
				
				<v-data-iterator
					:items-per-page="items.length"
					:items="items"
					:loading="loading"
				>
					<template #no-data>
						<UtilEmpty/>
					</template>
					<template #loader>
						<v-row dense class="pa-2">
							<v-col
								v-for="(_, k) in [0, 1, 2]"
								:key="k"
								cols="4"
								sm="4"
								xl="3"
							>
								<v-skeleton-loader
									class="border"
									type="article"
								></v-skeleton-loader>
							</v-col>
						</v-row>
					</template>
					<template v-slot:default="{ items }">
						<div class="d-flex flex-wrap pa-2 ga-2">
							<template v-for="item in items">
								<v-card
									variant="text"
									:class="item.raw.id === selectedData?.id ? 'bg-teal-lighten-5' : ''"
									:elevation="item.raw.id === selectedData?.id ? 3 : 0"
									:border="item.raw.id!==selectedData?.id"
									width="230"
									@click="onSelectItem(item.raw)"
								>
									<v-card-title class="text-body-1">
										<v-chip label size="small"
										        class="font-weight-bold"
										        variant="elevated"
										        v-if="item.raw.categoryId"
										        color="indigo-lighten-5"
										        elevation="1"
										>{{ categoryMap[item.raw.categoryId].title }}
										</v-chip>
										<span class=" text-black text-body-2">
											{{ item.raw.title }}
										</span>
									</v-card-title>
									<v-divider></v-divider>
									<v-card-actions>
										<div class="d-flex flex-column align-start justify-center align-content-center">
											<UtilMaterialView
												:level="item.raw.netLevel"
												:code="item.raw.materialCode"
											/>
											<v-spacer></v-spacer>
											<div class="d-flex flex-row px-2 align-center justify-space-between">
												<div>ស្តុក៖ <b>{{ item.raw.quantity }}</b></div>
												<div class="text-error text-end" v-if="item.raw.frozenQuantity > 0">
													<v-icon>mdi-snowflake</v-icon>
													({{ item.raw.frozenQuantity }})
												</div>
											</div>
										</div>
									</v-card-actions>
								</v-card>
							</template>
						</div>
					</template>
				</v-data-iterator>
			</div>
			
			<v-sheet
				width="1150"
				class="pa-0"
				border
			>
				<NuxtPage
					:id="id"
				></NuxtPage>
				<!--				<div v-if="!selectedData" class="pa-5 font-weight-light text-indigo text-center">-->
				<!--					ជ្រើសរើសស្តុកដើម្បីមើលពត៏មាន-->
				<!--				</div>-->
				<!--				<MaterialDetailTransaction-->
				<!--					v-if="selectedData"-->
				<!--					:height="250"-->
				<!--					:selected="selectedData"-->
				<!--				>-->
				<!--					<template #head>-->
				<!--						<div class="d-flex align-center">-->
				<!--							<div class="pa-5 d-flex ga-2 align-center">-->
				<!--								<span>តារាងប្រតិបត្តិការណ៍</span>-->
				<!--								<v-chip-->
				<!--									v-if="selectedData.categoryId"-->
				<!--									label size="small"-->
				<!--									class="font-weight-bold"-->
				<!--									variant="elevated"-->
				<!--									color="indigo-lighten-5"-->
				<!--									elevation="1"-->
				<!--								>{{ categoryMap[selectedData?.categoryId].title }}-->
				<!--								</v-chip>-->
				<!--								<strong v-if="selectedData.title">{{ selectedData?.title }}</strong>-->
				<!--								<UtilMaterialView-->
				<!--									:level="selectedData.netLevel"-->
				<!--									:code="selectedData.materialCode"-->
				<!--								/>-->
				<!--							</div>-->
				<!--							<div class="flex-fill text-end pt-1 pr-2">-->
				<!--								<v-btn-group-->
				<!--									v-if="selectedData"-->
				<!--									variant="outlined"-->
				<!--									density="comfortable"-->
				<!--									class="font-weight-bold"-->
				<!--									divided-->
				<!--									mandatory-->
				<!--									v-model="toggleButton"-->
				<!--								>-->
				<!--									<v-btn-->
				<!--										class="font-weight-bold"-->
				<!--										v-for="action in actionMaterialButtons"-->
				<!--										:title="action.title"-->
				<!--										@click="action.onClick()"-->
				<!--									>-->
				<!--										<template #default>-->
				<!--											<v-badge-->
				<!--												:model-value="!!action.showBadge"-->
				<!--												dot color="error" floating-->
				<!--											>-->
				<!--												<v-icon>{{ action.icon }}</v-icon>-->
				<!--											</v-badge>-->
				<!--										</template>-->
				<!--									</v-btn>-->
				<!--								</v-btn-group>-->
				<!--							</div>-->
				<!--						</div>-->
				<!--					</template>-->
				<!--				</MaterialDetailTransaction>-->
			</v-sheet>
		</v-card-text>
	</v-card>
	<div>
		<v-dialog
			v-model="dialogAddStock"
			persistent
			width="320"
		>
			<MaterialDetailAddMoreStock
				:item="selectedData"
				@close="
                () => {
                  getMaterialInventory();
                  dialogAddStock = false
                }"
			/>
		</v-dialog>
		<v-dialog
			v-model="dialogTransferOut"
			persistent
			max-width="400"
		>
			<MaterialDetailTransferOut
				:item="selectedData"
				@close="
				() => {
                    getMaterialInventory();
                    dialogTransferOut = false;
                }"
			/>
		</v-dialog>
		<v-dialog
			v-model="dialogTransferOutDetail"
			persistent
			width="auto"
		>
			<MaterialDetailTransferOutDetail
				:item="account"
				@close="dialogTransferOutDetail = false"
			/>
		</v-dialog>
		<v-dialog
			v-model="dialogTransferAccept"
			persistent
			width="auto"
		>
			<MaterialDetailTransferAccept
				:item="account"
				@close="closeTransferAccept"
			/>
		</v-dialog>
		<v-dialog
			width="320"
			persistent
			v-model="dialog"
			no-click-animation
		>
			<MaterialFormStockItem
				:type="selectedTypeForm"
				:item="selectedData"
				@close="() => {
                        dialog= false
                        getMaterialInventory()
                    }"
			/>
		</v-dialog>
	</div>
</template>

<style scoped>

</style>