<script
	setup
	lang="ts"
>
import type {ActionButton} from "~/types/type";
import {MaterialFormStockItem} from "#components";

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
		title: $t('create') + $t('stock'),
		icon: 'mdi-view-grid-plus-outline',
		color: 'error',
		showBadge: false,
		onClick() {
			component.value = MaterialFormStockItem
			componentBind.value = {
				prop: {
					type: 'ADD',
					userId: id
				},
				event: {
					close: closeDialog
				}
			}
			dialog.value = true;
		}
	},
]);

const categoryMap = await useMaterial().categoryCategoryMap();
const component = shallowRef();
const componentBind = shallowRef({
	event: {},
	prop: {}
})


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
						:append-icon="action.icon"
						@click="action.onClick()"
					>
						
						<v-badge
							:model-value="action.showBadge"
							content="2"
							color="error"
							inline
						>
							<span>{{ action.title }}</span>
						</v-badge>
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
					<v-sheet
						:height=" $vuetify.display.height- 155"
						border
					>
						<UtilEmpty :text="$t('emptyStock')"/>
					</v-sheet>
				</template>
				<template #loader>
					<v-sheet
						:height=" $vuetify.display.height- 155"
						border
						class="d-flex flex-row align-center justify-center "
					>
						<UtilLoading/>
					</v-sheet>
				</template>
				<template #default="{ items }">
					<v-sheet
						:height=" $vuetify.display.height- 155"
						border
						class="d-flex flex-wrap align-baseline align-content-start pa-2 ga-2 overflow-y-auto"
					>
						<template v-for="item in items">
							<v-hover #="{props, isHovering}">
								<v-card
									v-bind="props"
									:elevation="isHovering ? 3 : 0"
									variant="text"
									:class="item.raw.id === selectedData?.id ? 'bg-green-lighten-5' : ''"
									width="230"
									:border="!isHovering"
									class="text-body-2"
									@click="onSelectItem(item.raw)"
								>
									<v-card-title class="pa-2 py-1 pb-2">
										<v-chip
											v-if="item.raw.categoryId"
											label
											size="small"
											variant="tonal"
											elevation="0"
										>{{ categoryMap[item.raw.categoryId].title }}
										</v-chip>
									</v-card-title>
									<v-divider class="mx-2 border-dashed"></v-divider>
									<v-card-text class="d-flex flex-column ga-1 pa-2">
										<div class="d-flex flex-row justify-space-between">
											<div class="font-weight-bold">
												{{ item.raw.title }}
											</div>
											<UtilMaterialView
												variant="tonal"
												:level="item.raw.netLevel"
												:code="item.raw.materialCode"
											/>
										</div>
										<div class="d-flex flex-row align-center justify-space-between">
											<div>{{ $t('stock') }}៖ <b class="text-indigo">{{
													formatNum(item.raw.quantity)
												}}</b></div>
											<div
												class="text-error text-end"
												v-if="item.raw.frozenQuantity > 0"
											>
												<v-icon>mdi-snowflake</v-icon>
												({{ item.raw.frozenQuantity }})
											</div>
										</div>
									</v-card-text>
								</v-card>
							</v-hover>
						</template>
					</v-sheet>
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
		width="auto"
		persistent
		v-model="dialog"
	>
		<component
			:is="component"
			v-bind="componentBind.prop"
			v-on="componentBind.event"
		/>
	</v-dialog>
</template>

<style scoped>

</style>