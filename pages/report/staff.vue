<script
	setup
	lang="tsx"
>
import type {Header} from "~/types/type";

const entryCategoryList = await useEntryCategory().list();

const headers: Header[] = [
	{
		title: $t('jeweller'),
		key: 'jewellerId',
		sortable: false,
		fixed: true,
		
	},
];


const childHeaders = [
	{title: $t('use'), key: 'quantity', sortable: false, align: 'center'},
	{title: $t('loss'), key: 'jeweller', sortable: false, align: 'end'},
	{title: $t('debris'), key: 'debris', sortable: false, align: 'end',},
];
let categoriesHeader: any[] = []
const headerComputed = computed(() => {
	entryCategoryList.value.forEach(h => {
		let categoryHeaderObj: any = {
			title: null,
			key: null,
			sortable: false,
			align: 'center',
			children: childHeaders.map(c => {
				return {
					...c,
					key: `${c.key}-${h.id}`,
					categoryId: h.id
				}
			}),
		}
		categoryHeaderObj.title = h.title;
		categoryHeaderObj.key = `category-${h.id}`;
		categoriesHeader.push(categoryHeaderObj);
	})
	
	
	return headers.concat(categoriesHeader);
})
const colorWarn = (percent: number) => {
	if (percent < 1.5) {
		return 'success';
	} else if (percent < 3) {
		return 'primary';
	} else if (percent < 5) {
		return 'warning';
	} else {
		return 'red'
	}
};
const route = useRoute();
const {currentRoute} = useRouter();
const filter = ref<any>({
	groupId: null,
	jewellerIds: null,
	isNet: false
});
watch(
	() => route.query || currentRoute.value.name === 'report-staff',
	async query => {
		filter.value = await {...filter.value, ...query};
		await refresh();
	}
)
const {data, status, refresh} = await useLazyAsyncData(
	'reportStaff',
	() => useReport().serviceJewellerLoss(filter.value)
);


const items = computed(() => {
	if (status.value === 'pending') {
		return []
	} else {
		return data.value.records
	}
})

const updatePosition = (event: any) => {
	filter.value.jewellerIds = event;
	refresh();
}
const clearPosition = () => {
	filter.value.groupId = null
	filter.value.jewellerIds = null;
	refresh()
}

</script>

<template>
	<ClientOnly>
		<Teleport to="#report-staff">
			<div class="d-flex flex-row align-center ga-2">
				<dev-only>
					<v-checkbox
						label="24K"
						density="comfortable"
						hide-details
						v-model="filter.isNet"
						color="indigo"
						:class="{'text-indigo font-weight-bold':filter.isNet}"
						@update:model-value="refresh"
					></v-checkbox>
					<v-responsive min-width="250">
						<LogicEmployee
							#default="{positions, onFilter}"
							@updateJWIds="updatePosition"
						>
							<v-select
								:placeholder="$t('position')"
								:items="positions"
								item-value="id"
								variant="outlined"
								density="comfortable"
								hide-details
								v-model="filter.groupId"
								clearable
								@click:clear="clearPosition"
								@update:model-value="onFilter(filter)"
							/>
						</LogicEmployee>
					</v-responsive>
				</dev-only>
				<v-btn
					variant="tonal"
					icon="mdi-restart"
					@click="refresh"
				></v-btn>
			</div>
		</Teleport>
	</ClientOnly>
	<v-data-table-virtual
		hover
		fixed-header
		:headers="headerComputed"
		:height="$vuetify.display.height - 190"
		:loading="status==='pending'"
		:items="items"
	>
		<template #no-data>
			<UtilEmpty
				:text="$t('noData')"
			/>
		</template>
		<template #header.jewellerId="{column}">
			<div class="fill-height d-flex flex-row align-center justify-space-around my-2 font-weight-bold px-0">
				<v-sheet
					width="200"
					class="bg-transparent"
				>{{ column.title }}
				</v-sheet>
				<v-spacer/>
				<div></div>
				<v-divider vertical/>
				<v-sheet
					class="bg-transparent"
					width="220"
				>
					<v-row
						dense
						no-gutters
						align="center"
						align-content="center"
					>
						<v-col align="end">
							{{ $t('use') }}
						</v-col>
						<v-col align="end">
							{{ $t('loss') }}
						</v-col>
						<v-col align="end">{{ $t('debris') }}</v-col>
					</v-row>
				</v-sheet>
			</div>
		</template>
		<template #item.jewellerId="{value, item}">
			<div class="d-flex flex-row align-center justify-space-around my-2">
				<div>
					<LogicStaff
						v-if="value"
						:id="value"
						#default="{fullName, avatarUrl, position}"
					>
						<div class="d-flex align-center ga-2">
							<v-avatar
								size="40"
							>
								<UtilImage
									v-if="avatarUrl"
									:src="avatarUrl"
								></UtilImage>
							</v-avatar>
							<v-sheet
								class="font-weight-bold text-wrap"
								min-width="100"
							>
								<div>{{ fullName || 'unknown' }}</div>
								<div
									class="text-caption"
									v-if="position"
								>{{ position }}
								</div>
							</v-sheet>
						
						</div>
					</LogicStaff>
					<div
						v-else
						class="text-error"
					>
						មិនបានកំណត់ជាង
					</div>
				</div>
				<v-spacer/>
				<v-sheet
					width="220"
					class="border-s"
				>
					<v-row
						dense
						no-gutters
					>
						<v-col
							align="end"
						>
							<div
								class="text-indigo-darken-4 font-weight-bold"
							>{{ formatNumber(item.summary.weightJeweller, 'standard', 0) }}
							</div>
							<div v-tooltip:bottom="'ចំនួនសកម្មភាព'">{{ item.summary.jewelryCount }}</div>
						</v-col>
						<v-col
							align="end"
						>
							<div
								class="font-weight-bold"
							>{{
									formatNumber(item.summary.weightLoss ?? 0, 'standard', 0)
								}}
							</div>
							<div
								class="text-caption"
								:class="`text-${colorWarn(item.summary.lossPercent)}`"
								v-if="item.summary.lossPercent"
							>{{ formatNumber(item.summary.lossPercent ?? 0) }} %
							</div>
						</v-col>
						<v-col
							align="end"
						>
							<div
								class="font-weight-bold"
							>{{
									formatNumber(item.summary.weightRemainingMaterialAudit ?? 0, 'standard', 0)
								}}
							</div>
							<div
								class="text-caption"
								:class="`text-${colorWarn(item.summary.remainingAuditPercent)}`"
								v-if="item.summary.remainingAuditPercent"
							>{{ formatNumber(item.summary.remainingAuditPercent ?? 0) }} %
							</div>
						</v-col>
					</v-row>
				</v-sheet>
			</div>
		</template>
		
		<template
			v-for="c in entryCategoryList"
			#[`header.category-${c.id}`]
		>
			<v-sheet
				
				class="fill-height d-flex flex-row  align-center border-e ga-2 bg-transparent pr-4"
			>
				<LogicEntryCategory
					:id="c.id"
					#="{title, color, icon}"
				>
					<v-spacer/>
					<v-icon
						:color
						:icon
					/>
					<span
						:class="`text-${color}`"
						class="font-weight-bold"
					>{{ title }}</span>
					<v-spacer/>
				</LogicEntryCategory>
			</v-sheet>
		</template>
		<template
			v-for="c in entryCategoryList"
			#[`item.quantity-${c.id}`]="{item}"
		>
			<v-sheet
				width="55"
				class="fill-height d-flex flex-column justify-center align-content-end align-end bg-transparent   pr-1"
			>
				<div>{{ formatNumber(item.categories[c.id]?.weightJeweller ?? 0, 'standard', 0) }}</div>
				
				<div
					class="text-body-2 font-weight-bold"
					v-tooltip:bottom="'ចំនួនគ្រឿង'"
				>{{ item.categories[c.id]?.jewelryCount }}
				</div>
			</v-sheet>
		</template>
		<template
			v-for="c in entryCategoryList"
			#[`item.jeweller-${c.id}`]="{item}"
		>
			<v-sheet
				width="45"
				class="fill-height d-flex flex-column justify-center align-content-end align-end bg-transparent pr-1"
			>
				<div>{{ formatNumber(item.categories[c.id]?.weightLoss ?? 0, 'standard', 0) }}</div>
				<div
					class="text-caption"
					:class="`text-${colorWarn(item.categories[c.id]?.lossPercent)}`"
					v-if="item.categories[c.id]?.lossPercent"
				>{{ formatNumber(item.categories[c.id]?.lossPercent ?? 0) }} %
				</div>
			</v-sheet>
		</template>
		
		<template
			v-for="c in entryCategoryList"
			#[`header.debris-${c.id}`]
		>
			<v-sheet
				class="fill-height d-flex flex-row justify-center bg-transparent align-center border-e pa-0"
			>
				<span>{{ $t('debris') }}</span>
			</v-sheet>
		</template>
		
		<template
			v-for="c in entryCategoryList"
			#[`item.debris-${c.id}`]="{item}"
		>
			<v-sheet
				width="45"
				class="fill-height d-flex flex-column justify-center bg-transparent border-e border-e pr-1"
			>
				
				<div>{{ formatNumber(item.categories[c.id]?.weightRemainingMaterialAudit ?? 0, 'standard', 0) }}</div>
				<div
					class="text-caption"
					:class="`text-${colorWarn(item.categories[c.id]?.remainingAuditPercent)}`"
					v-if="item.categories[c.id]?.remainingAuditPercent"
				>{{ formatNumber(item.categories[c.id]?.remainingAuditPercent ?? 0) }} %
				</div>
			</v-sheet>
		</template>
	
	</v-data-table-virtual>
</template>

<style scoped>
</style>