<script
	setup
	lang="ts"
>
import {useSum} from "@vueuse/math";
import type {Header} from "~/types/type";
import {useDateFormat} from "@vueuse/core";

const headers = ref<Header[]>([
	{
		title: $t('index'),
		key: 'index',
		sortable: false
	},
	{
		title: $t('code'),
		key: 'jewelryCode',
		sortable: false
	},
	{
		title: $t('material'),
		key: 'material',
		sortable: false,
		align: 'center'
	},
	// {
	// 	title: $t('photo'),
	// 	key: 'avatarUrl',
	// 	sortable: false
	// },
	{
		title: $t('photo'),
		key: 'samplePhotos',
		sortable: false,
	},
	{
		title: $t('add'),
		key: 'weightStoneAdded',
		sortable: false,
		align: 'center'
	},
	
	{
		title: $t('return'),
		key: 'weightStoneRemains',
		align: 'center',
		sortable: false
	},
	{
		title: $t('weightJeweller'),
		key: 'weightJeweller',
		sortable: false,
		align: 'end'
	},
])

const loading = ref(false);

const item = inject<any>('item')
const dialog = ref(false);
const shapeMap = useState<any>('shapeMap')

const items = ref<any[]>([]);
const entryDetails = ref<any[]>([]);

const componentType = shallowRef();
const eventAndProp = shallowRef<any>({
	prop: {},
	event: {}
})


const fetchDetail = async () => {
	loading.value = true;
	const fetchItem = await useEntry().detail({entryId: item.id});
	if (fetchItem) {
		entryDetails.value = fetchItem
	}
	loading.value = false;
};
const fetchStoneByEntryId = async () => {
	loading.value = true;
	const fetchItem = await useEntry().stoneNotes({entryId: item.id});
	if (fetchItem) {
		items.value = fetchItem;
		entryDetails.value.forEach(edt => {
				edt.stones = items.value.filter(it => edt.jewelryId === it.jewelryId);
				edt.weightStoneAdded = useSum(edt.stones.filter((st: any) => !st.isRemaining).map((st: any) => st.weight)).value;
				edt.weightStoneRemains = useSum(edt.stones.filter((st: any) => st.isRemaining).map((st: any) => st.weight)).value;
			}
		)
	}
	loading.value = false;
};

const refresh = async () => {
	loading.value = true
	await fetchDetail()
	await fetchStoneByEntryId()
	loading.value = false
}
onMounted(async () => {
	await fetchDetail();
	await fetchStoneByEntryId();
})
</script>

<template>
	<v-divider/>
	<v-data-table-virtual
		fixed-header
		:height="700"
		:headers
		:items="entryDetails"
		:loading
		show-expand
	>
		<template #loading>
			<v-skeleton-loader type="list-item-two-line"/>
		</template>
		<template #item.index="{index}">
			<b>{{ index + 1 }}</b>.
		</template>
		<template #item.jewelryCode="{item}">
			<div class="d-flex flex-column ga-1">
				<b>{{ item.jewelryCode }}</b>
				<LogicCustomer
					:id="item.customerId"
					#default="{color, group, customerName}"
				>
					<div class="text-caption">
						<b :class="`text-${color}`">{{ group }}</b>
						- <span>{{ customerName }}</span>
					</div>
				</LogicCustomer>
				<div class="text-caption">
					<span v-if="item.grade">{{ $t('grade') }}: <b>{{ item.grade }}</b></span>
					<span v-if="item.grade && item.size">-</span>
					<span v-if="item.size">{{ $t('size') }}: <b>{{ item.size }}</b></span>
				</div>
			</div>
		</template>
		<template #item.material="{item}">
			<UtilMaterialView
				:code="item.materialCode"
				:level="item.netLevel"
			/>
		</template>
		<template #item.avatarUrl="{value}">
			<UtilImage :src="value"/>
		</template>
		<template #item.samplePhotos="{value}">
			<UtilPhotos :src="value"/>
		</template>
		<template #item.weightStoneAdded="{value}">
			<b>{{ formatNumber(value) }}</b>
		</template>
		<template #item.weightStoneRemains="{value}">
			<b>{{ formatNumber(value) }}</b>
		</template>
		<template #expanded-row="{item, columns}">
			<tr>
				<td
					class=" pa-0"
					:colspan="columns.length "
				>
					<EntryUtilStoneMovement
						:item="item.stones"
						v-model:dialog="dialog"
						v-model:component-type="componentType"
						v-model:event-and-prop="eventAndProp"
						#default="{items, active, cancel}"
						@refresh="refresh"
					>
						<v-row
							dense
							no-gutters
							class="ga-1 pa-1"
						>
							<v-col>
								<v-btn
									:height="45"
									:text="$t('give')"
									block
									append-icon="mdi-arrow-top-right-thin-circle-outline"
									@click="active(false, item)"
								/>
							</v-col>
						</v-row>
						<v-list
							class="pa-0"
						>
							<v-list-item
								v-for="(stone, i) in items"
								:class="i < items.length-1? 'border-b' : ''"
							>
								
								<td
									colspan="5"
									class="text-body-2 align-center pa-0"
								>
									<div
										class="d-flex flex-row  ga-2 align-center pa-1"
										:class="stone.isRemaining ? 'bg-indigo-lighten-5':''"
									>
										<v-sheet
											width="20"
											class="bg-transparent"
										>{{ i + 1 }}.
										</v-sheet>
										
										<UtilImage
											:border="false"
											:width="20"
											:height="20"
											:src="shapeMap[stone.shapeName].avatarUrl"
										/>
										<LogicStoneType
											:id="stone.stoneTypeId"
											#="{typeName}"
										>
											<v-sheet
												min-width="50"
												class="bg-transparent"
											>{{ typeName }}
											</v-sheet>
										</LogicStoneType>
										<v-sheet
											min-width="70"
											class="bg-transparent"
										>
											<b>{{ stone.length }}</b>mm
											<span
												v-if="!shapeMap[stone.shapeName].isWidthEqual"
											>
													x {{ stone.width }}
												</span>
										</v-sheet>
										<v-spacer/>
										<v-icon
											size="small"
											icon="mdi-weight-gram"
										/>
										<v-sheet
											class="bg-transparent"
											width="40"
										>:{{ formatNumber(stone.weight) }}
										</v-sheet>
										
										<v-sheet
											width="40"
											class="text-end bg-transparent"
										>x <b class="text-indigo-accent-4">{{ stone.quantity }}</b></v-sheet>
										<v-spacer/>
										<v-sheet
											min-width="135"
											class="text-end bg-transparent text-caption"
										>{{ useDateFormat(stone.updatedAt, 'DD/MM/YY hh:mm A').value }}
										</v-sheet>
										
										<v-spacer/>
										<v-sheet
											width="60"
											class="bg-transparent"
										>
											<v-chip
												v-if="stone.isRemaining"
												variant="text"
												size="small"
												:text="$t('return')"
											
											/>
											<v-chip
												color="indigo"
												append-icon="mdi-arrow-top-right-thick"
												v-else
												variant="text"
												size="small"
												:text="$t('give')"
											/>
										</v-sheet>
										<v-sheet
											class="bg-transparent text-caption d-flex ga-1"
										>
											<UtilImage
												:width="50"
												:height="50"
												:src="stone.photoUrl"
												:dialog="true"
											/>
											<UtilNoteView
												:height="50"
												:width="80"
												:note="stone.note"
											/>
										</v-sheet>
										<v-sheet
											width="50"
											class="text-caption text-end bg-transparent"
										>
											
											<b :class="{'text-purple':stone.stoneStatus=== 'customer'}">
												{{
													$t(stone.stoneStatus)
												}}
											</b>
										</v-sheet>
										<v-sheet
											width="150"
											class="text-end bg-transparent"
										>
											<v-btn-group
												border
												divided
												density="compact"
											>
												<v-btn
													v-if="!stone.isRemaining"
													size="small"
													class="text-caption"
													append-icon="mdi-arrow-bottom-left-thin-circle-outline"
													:text="$t('return')"
													@click="active(true, item, stone)"
												/>
												<v-btn
													color="red"
													variant="tonal"
													size="small"
													@click="cancel(stone.id)"
												>
													<v-icon icon="mdi-close-circle-outline"/>
												</v-btn>
											</v-btn-group>
										</v-sheet>
									</div>
								</td>
							</v-list-item>
						</v-list>
					</EntryUtilStoneMovement>
				</td>
			</tr>
		</template>
	</v-data-table-virtual>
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