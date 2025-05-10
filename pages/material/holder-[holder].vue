<script
	setup
	lang="ts"
>
import type {ActionButton} from "~/types/type";

const route = useRoute();
const id: number = parseInt(<string>route.params.holder);
const account: any = ref(null);
const items = ref<any[]>([]);
const loading = ref(false)
const dialog = ref(false);
const selectedData = ref<any>();
const toggleButton = ref(null);
const toggle = ref('all');
const currentPath = computed(() => {
	return `/material/holder-${route.params.holder}/`
})
const accountActionButtons = ref<ActionButton[]>([
	{
		title: $t('transferOut'),
		icon: 'mdi-transfer-up',
		showBadge: false,
		value: 'transfer',
		onClick() {
			selectedData.value = null;
			navigateTo({
				name: 'material-holder-holder-transfer'
			})
		}
	},
	{
		title: $t('accept') + ' ' + $t('return'),
		icon: 'mdi-transfer-down',
		showBadge: false,
		value: 'return',
		onClick() {
			selectedData.value = null;
			navigateTo({
				name: 'material-holder-holder-return'
			})
		}
	},
	{
		title: $t('add') + ' ' + $t('stock'),
		icon: 'mdi-view-grid-plus-outline',
		color: 'success',
		showBadge: false,
		onClick() {
			dialog.value = true;
		}
	},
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
	navigateTo({
		path: `${currentPath.value}transaction`,
		query: {
			materialId: selectedData.value.id,
		}
	})
};
const closeDialog = (event: any) => {
	if (event) {
		getMaterialInventory();
	}
	dialog.value = false
}
const changeDataPage = (event: any) => {
	if (event) {
		getMaterialInventory();
	}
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
	<div class="d-flex flex-row pa-0">
		<v-sheet
			width="725"
			class="border-e"
		>
			<div class="d-flex bg-orange-lighten-4 flex-row align-center pa-2">
				<v-btn-toggle
					v-model="toggle"
					color="primary"
					density="comfortable"
					mandatory
				>
					<v-btn value="all">{{ $t('all') }}</v-btn>
					<v-btn
						value="stockOnly"
						disabled
					>{{ $t('stockOnly') }}
					</v-btn>
				</v-btn-toggle>
				<v-spacer></v-spacer>
				<v-btn-toggle
					variant="elevated"
					density="comfortable"
					selected-class="font-weight-bold"
					divided
					mandatory
					border
					v-model="toggleButton"
				>
					<v-btn
						v-for="action in accountActionButtons"
						:base-color="action.color"
						:text="action.title"
						:value="action.value"
						@click="action.onClick()"
					>
						<template #append>
							<v-badge
								:model-value="action.showBadge"
								dot
								color="error"
								floating
							>
								<v-icon>{{ action.icon }}</v-icon>
							</v-badge>
						</template>
					</v-btn>
				</v-btn-toggle>
			</div>
			<v-divider></v-divider>
			
			<v-data-iterator
				:items-per-page="items.length"
				:items="items"
				:loading="loading"
			>
				<template #no-data>
					<UtilEmpty :text="$t('emptyStock')"/>
				</template>
				<template #loader>
					<UtilLoading/>
				</template>
				<template #default="{ items }">
					<div class="d-flex flex-wrap pa-2 ga-2">
						<template v-for="item in items">
							<v-card
								variant="text"
								:class="item.raw.id === selectedData?.id ? 'bg-green-lighten-5' : ''"
								width="230"
								border
								@click="onSelectItem(item.raw)"
							>
								<v-card-title class="text-body-1 d-flex ga-2 align-center">
									<v-chip
										label
										size="small"
										class="font-weight-bold"
										variant="tonal"
										v-if="item.raw.categoryId"
										elevation="0"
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
											<div>{{ $t('stock') }}៖ <b>{{ item.raw.quantity }}</b></div>
											<div
												class="text-error text-end"
												v-if="item.raw.frozenQuantity > 0"
											>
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
		</v-sheet>
		<v-sheet
			class="pa-0 flex-fill"
		>
			<NuxtPage
				:id="id"
				:item="selectedData"
				@change="changeDataPage"
			></NuxtPage>
		</v-sheet>
	</div>
	<v-dialog
		width="320"
		persistent
		v-model="dialog"
	>
		<MaterialFormStockItem
			type="ADD"
			:user-id="id"
			@close="closeDialog"
		/>
	</v-dialog>
</template>

<style scoped>

</style>