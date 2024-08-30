<script
	setup
	lang="ts"
>
import {useToNumber} from "@vueuse/core";
import {EntryGemRemain} from "#components";

const id = computed(() => useToNumber(<string>useRoute().params.id).value);
const {back} = useRouter();
const detailById = await useEntry().findById({entryId: id.value});
const itemById = await useEntry().detail({entryId: id.value});
const movementItem = ref<any[]>([
	{
		"isDeleted": false,
		"isRemaining": false,
		"jewelryCode": 'RDN0021',
		"photoUrl": null,
		"shape": 'round',
		"width": 1,
		"length": 1,
		"quantity": 254,
		"weightCT": 0.52,
		"resource": "customer",
		"stoneTypeId": 5,
		"countedQuantity": 3,
		"countedWeightCT": 0.03,
		"countedWeightL": 0.14
	},
	{
		"isDeleted": false,
		"isRemaining": false,
		"jewelryCode": 'RDN0021',
		"photoUrl": null,
		"shape": 'round',
		"width": 1,
		"length": 1,
		"quantity": 254,
		"weightCT": 0.52,
		"resource": "stock",
		"stoneTypeId": 5,
		"countedQuantity": 50,
		"countedWeightCT": 0.45,
		"countedWeightL": 2.4
	},
	{
		"isDeleted": false,
		"isRemaining": false,
		"jewelryCode": 'RDN0021',
		"photoUrl": "2024/test/jewelry1724752289993.png",
		"shape": 'round',
		"width": 1,
		"length": 1,
		"quantity": 254,
		"weightCT": 0.52,
		"resource": "unknown",
		"stoneTypeId": 5,
		"countedQuantity": 100,
		"countedWeightCT": 0.9,
		"countedWeightL": 4.8
	},
	{
		"isDeleted": false,
		"isRemaining": false,
		"jewelryCode": 'RDN0021',
		"photoUrl": null,
		"shape": 'round',
		"width": 1,
		"length": 1,
		"quantity": 254,
		"weightCT": 0.52,
		"resource": "stock",
		"stoneTypeId": 5,
		"countedQuantity": 100,
		"countedWeightCT": 0.9,
		"countedWeightL": 4.8
	},
	{
		"isDeleted": true,
		"isRemaining": true,
		"jewelryCode": 'RDN0021',
		"photoUrl": null,
		"shape": 'round',
		"width": 1,
		"length": 1,
		"quantity": 254,
		"weightCT": 0.52,
		"resource": 'unknown',
		"stoneTypeId": 5,
		"countedQuantity": 1,
		"countedWeightCT": 0.01,
		"countedWeightL": 0.05
	},
	{
		"isDeleted": false,
		"isRemaining": true,
		"jewelryCode": 'RDN002123',
		"photoUrl": null,
		"shape": 'heart',
		"width": 1.2,
		"length": 1.2,
		"quantity": 27,
		"weightCT": 0.52,
		"resource": 'customer',
		"stoneTypeId": 5,
		"countedQuantity": 1,
		"countedWeightCT": 0.01,
		"countedWeightL": 0.05
	},
	{
		"isDeleted": false,
		"isRemaining": true,
		"jewelryCode": 'RDN002123',
		"photoUrl": null,
		"shape": 'heart',
		"width": 1.2,
		"length": 1.2,
		"quantity": 27,
		"weightCT": 0.52,
		"resource": 'customer',
		"stoneTypeId": 5,
		"countedQuantity": 1,
		"countedWeightCT": 0.01,
		"countedWeightL": 0.05
	}
])
const componentType = shallowRef();
const eventProp = shallowRef({
	event: {},
	prop: {}
})
const dialog = ref(false)
const give = () => {
	componentType.value = EntryGemRemain;
	eventProp.value = {
		prop: {
			isRemaining: false
		},
		event: {
			close: () => {
				dialog.value = false
			}
		}
	}
	dialog.value = true;
}
onMounted(() => {
	useStone().listShape();
})
</script>

<template>
	<v-toolbar
		density="compact"
	>
		<template #prepend>
			<v-btn
				rounded
				variant="tonal"
				class="font-weight-bold"
				prepend-icon="mdi-arrow-left-circle"
				:text="$t('back')"
				@click="back"
			></v-btn>
		</template>
		<template #default>
			<LogicEntryCategory
				:id="detailById.categoryId"
				#default="{title, icon, color}"
			>
				<v-chip
					class="font-weight-bold"
					:color="color"
					variant="flat"
					label
					:append-icon="icon"
				>{{ title }}
				</v-chip>
			</LogicEntryCategory>
			<div class="font-weight-bold text-body-2 pl-4">{{ detailById.entryNumber }}</div>
		</template>
		<template #append>
			<v-btn-group
				border
				divided
				density="compact"
			>
				<v-btn
					color="indigo"
					class="font-weight-bold"
					variant="flat"
					append-icon="mdi-arrow-up"
					:text="$t('add')"
					@click="give"
				></v-btn>
			</v-btn-group>
		</template>
	</v-toolbar>
	<div class="d-flex flex-row">
		<v-sheet
			width="900"
			border
			class="border-e ma-1 rounded"
		>
			<EntryGem
				:items="itemById"
			/>
		</v-sheet>
		<div class="flex-fill pr-1 pt-1">
			<EntryGemMovement
				:items="movementItem"
			/>
		</div>
	</div>
	<v-dialog
		v-model="dialog"
		persistent
		width="auto"
	>
		<component
			:is="componentType"
			v-bind="eventProp.prop"
			v-on="eventProp.event"
		/>
	</v-dialog>
</template>

<style scoped>

</style>