<script
	setup
	lang="ts"
>
import type {CountedItem} from "~/types/gem";
import type {Header} from "~/types/type";

defineProps<{
	items: CountedItem[]
}>();
const emit = defineEmits<{
	(e: 'remove', index: number): void;
}>()
const headers = ref<Header[]>([
	{
		title: $t('index'),
		key: 'index',
		sortable: false,
		width: 20
	},
	{
		title: $t('photo'),
		key: 'photoUrl',
		sortable: false
	},
	{
		title: $t('resource'),
		key: 'resource',
		sortable: true,
		value: (e: CountedItem) => $t(e.resource || '')
	},
	{
		title: $t('shape'),
		key: 'shape',
		sortable: true
	},
	{
		title: $t('type') + $t('stone'),
		key: 'stoneTypeId',
		sortable: true
	},
	{
		title: $t('length'),
		key: 'length',
		sortable: false
	},
	{
		title: $t('weight'),
		key: 'weight',
		align: 'end',
		sortable: false,
	},
	{
		title: $t('quantity') + $t('count'),
		key: 'countedQuantity',
		sortable: false,
		align: 'end',
	},
	{
		title: '',
		key: 'remove',
		sortable: false,
		align: 'end'
	}
]);

const groupByValue = ref<'stoneById' | 'resource' | 'shape' | 'ungroup'>('ungroup')
const groupBy = computed(() => {
	switch (groupByValue.value) {
		case 'shape':
			return [{
				key: 'shape',
				sort: 'asc'
			}]
		case 'resource':
			return [{
				key: 'resource',
				sort: 'asc'
			}]
		case 'stoneById':
			return [{
				key: 'stoneTypeId',
				sort: 'asc'
			}]
		case 'ungroup':
			return undefined
	}
});
const shapeMap = useState<any>('shapeMap');
const stoneMap = useState<any>('stoneMap');
</script>

<template>
	<v-data-table-virtual
		hover
		:height="$vuetify.display.height - 320"
		:headers
		:items
		:group-by="groupBy"
		fixed-header
		class="border rounded"
	>
		<template #top>
			<div class="text-center px-2 py-1 bg-indigo-lighten-5  font-weight-bold text-indigo d-flex justify-space-between align-center">
				<div>តារាងរៀបគ្រឿង</div>
				<v-spacer></v-spacer>
				<v-btn-toggle
					v-model="groupByValue"
					border
					divided
					mandatory
					density="compact"
				>
					<v-btn
						color="indigo"
						class="font-weight-bold"
						value="ungroup"
					>ungroup
					</v-btn>
					<v-btn
						value="resource"
					>ប្រភព
					</v-btn>
					<v-btn
						value="stoneById"
					>ប្រភេទ
					</v-btn>
					<v-btn
						value="shape"
					>រូបរាងត្បូង
					</v-btn>
				</v-btn-toggle>
			</div>
			<v-divider/>
		</template>
		<template #item.index="{index}">
			{{ index + 1 }}.
		</template>
		<template #group-header="{ item, columns, toggleGroup, isGroupOpen }">
			<tr v-if="groupByValue">
				<td
					:colspan="columns.length"
				
				>
					<div class="d-flex flex-row align-center">
						<VBtn
							:icon="isGroupOpen(item) ? '$expand' : '$next'"
							size="small"
							variant="text"
							@click="toggleGroup(item)"
						></VBtn>
						<v-chip
							class="font-weight-bold"
							v-if="groupByValue=== 'stoneById'"
						>
							{{ stoneMap[item.value].name }}
						</v-chip>
						<UtilImage
							:border="false"
							:height="45"
							:width="45"
							v-if="groupByValue==='shape'"
							:src="shapeMap[item.value].avatarUrl"
						/>
						<b v-if="groupByValue==='resource'">{{ $t(item.value) }}</b>
					</div>
				
				</td>
			</tr>
		</template>
		<template #no-data>
			<UtilEmpty
				:text="'គ្នានទិន្នន័យរាប់ត្បូង!'"
			/>
		</template>
		<template #item.photoUrl="{value}">
			<UtilImage
				:src="value || ''"
				:height="70"
				:width="70"
				:dialog="true"
			/>
		</template>
		<template #item.shape="{value}">
			<UtilImage
				:height="50"
				:width="50"
				:border="false"
				:src="value ? shapeMap[value].avatarUrl : ''"
			/>
		</template>
		<template #item.stoneTypeId="{value}">
			<v-chip
				class="font-weight-bold"
				v-if="value"
			>{{ stoneMap[value].name }}
			</v-chip>
		</template>
		<template #item.length="{item}">
			<b>{{ item.length }} mm</b> x {{ item.width }}
		</template>
		<template #item.weight="{item}">
			<div>
				{{ item.countedWeightCT }} ct ≈
				<v-chip
					size="small"
					class="font-weight-bold"
				>{{ item.countedWeightL }} L
				</v-chip>
			</div>
		</template>
		<template #item.countedQuantity="{value}">
			<div><b>{{ value }}</b> p</div>
		</template>
		<template #item.remove="{index}">
			<v-btn
				color="error"
				variant="text"
				icon="mdi-close-box"
				@click="emit('remove', index)"
			/>
		</template>
		<template #bottom>
			<v-divider/>
			<slot name="bottom"/>
		</template>
	</v-data-table-virtual>
</template>

<style scoped>

</style>