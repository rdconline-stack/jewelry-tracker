<script
	setup
	lang="ts"
>
import {JewelryProgressAssembly, PrintOrder, PrintUnfinishedJewelry, UtilImgGridAndFull} from "#components";
import {UseClipboard} from "@vueuse/components";

const prop = withDefaults(defineProps<{
	items: any[],
	minusHeight?: number | string,
	summary?: any,
}>(), {
	minusHeight: 184
});


const gradeMap = useState<any>('jewelryGradeMap', () => {
	return {}
});

const stages = useJewelry().stages()
const cats = useState<any[]>('jewelryCategories');
const categories = computed(() => {
	return cats.value.filter((c: any) => !c.parentId)
});

const currentPage = ref(1);
const itemPerPage = ref(25);


const headers: readonly any[] = [
	{
		title: $t('index'),
		key: 'index',
		sortable: false,
		width: 20,
		
	},
	{
		title: $t('type'),
		key: 'categoryId',
		sortable: false,
		width: 180,
		
	},
	{
		title: $t('customer'),
		key: 'customerId',
		sortable: false,
		width: 210
	},
	{
		title: $t('photo'),
		key: 'avatarUrl',
		sortable: false,
		align: 'center',
	},
	{
		title: $t('jw') + $t('info'),
		key: 'jewelry',
		sortable: false,
		width: 310,
		align: 'center',
	},
	{
		title: $t('complement'),
		key: 'complements',
		sortable: false,
		align: 'center',
		width: 120
	},
	{
		title: $t('designer'),
		key: 'modelingStaff',
		sortable: false,
		align: 'end',
		width: 160
	},
	{
		title: $t('deadline'),
		key: 'deadline',
		sortable: true,
		width: 160
	},
	{
		title: $t('currentWork'),
		key: 'stage',
		sortable: false,
		align: 'center',
		width: 220
	},
	{
		title: $t('status'),
		key: 'stageStatus',
		sortable: false,
		align: 'center'
	},
	{
		title: $t('updatedAt'),
		key: 'updatedAt',
		sortable: true,
		width: 190,
		align: 'end'
	},
	{
		title: $t('detail'),
		key: 'detail',
		sortable: false,
		width: 50,
		align: 'end'
	},
]
const dialog = ref(false)
const componentDialog = shallowRef()
const eventAndPropDialog = shallowRef({
	event: {},
	prop: {}
})

const viewDateType = ref<'created' | 'updated'>('updated')
const switchToCategory = ref(false);

const sortDirection = ref('desc');

const filteredItems = computed(() => {
	let filtered: any[] = prop.items;
	
	return filtered.sort((a, b) => {
		const dateA = new Date(a[viewDateType.value + 'At']).getDay();
		const dateB = new Date(b[viewDateType.value + 'At']).getDay();
		
		return sortDirection.value === 'asc' ? dateA - dateB : dateB - dateA;
	});
});
const timeline = (item: any) => {
	componentDialog.value = JewelryProgressAssembly;
	eventAndPropDialog.value = {
		prop: {
			item
		},
		event: {
			close: () => {
				dialog.value = false
			}
		}
	}
	dialog.value = true
}
const detail = (item: any) => {
	componentDialog.value = PrintOrder;
	eventAndPropDialog.value = {
		event: {
			close: () => {
				dialog.value = false
			}
		},
		prop: {item, isPrint: true}
	}
	dialog.value = true
}
const getTotal = (key: string): number => {
	let total = 0;
	if (prop.items && prop.items.length > 0) {
		total = prop.items.filter((item: any) => item.stage == key).length;
	}
	return total
}
const getTotalByCat = (id: number): number => {
	let total = 0;
	if (prop.items && prop.items.length > 0) {
		total = prop.items.filter((item: any) => item.categoryParentId == id).length;
	}
	return total
}

const photoUrls = (item: any) => {
	let imgs: { type: string, src: string }[] = [];
	if (item.avatarUrl) {
		imgs.push({
			type: 'avatar',
			src: item.avatarUrl
		})
	}
	if (item.samplePhotos && item.samplePhotos.length > 0) {
		item.samplePhotos.forEach((src: string) => {
			imgs.push({
				type: 'sample',
				src
			})
		})
	}
	if (item.designAvatarUrl) {
		imgs.push({
			type: 'design',
			src: item.designAvatarUrl
		})
	}
	componentDialog.value = UtilImgGridAndFull;
	eventAndPropDialog.value = {
		prop: {
			images: imgs
		},
		event: {}
	}
	if (imgs.length > 0) {
		dialog.value = true;
	}
}
const onPrint = () => {
	componentDialog.value = PrintUnfinishedJewelry;
	eventAndPropDialog.value = {
		prop: {
			items: prop.items
		},
		event: {}
	}
	dialog.value = true
}
</script>

<template>
	<v-data-table
		v-model:items-per-page="itemPerPage"
		v-model:page="currentPage"
		:headers
		:items="filteredItems"
		:height="$vuetify.display.height - minusHeight"
		:items-per-page-text="$t('itemsPerPageText')"
		hover
		fixed-footer
		fixed-header
	>
		<template #no-data>
			<UtilEmpty
				image="/png/empty-data.png"
				color="error"
				:title="$t('notFound') + '!'"
			/>
		</template>
		<template #footer.prepend>
			<div class="pl-2">
				<v-switch
					color="orange-darken-1"
					:label="$t('switchToCategory')"
					hide-details
					density="compact"
					inset
					v-model="switchToCategory"
				/>
			</div>
			<v-spacer/>
			<div class="d-flex flex-row align-center ga-1 pr-2 justify-space-between">
				<v-divider vertical/>
				<v-spacer></v-spacer>
				<template v-if="switchToCategory">
					<div
						class="d-flex flex-row align-center text-body-2 ga-1"
						v-for="category in categories"
					>
						
						<template
							v-if="getTotalByCat(category.id) > 0"
						>
							<pre>{{ category.description }}:</pre>
							<v-chip
								class="font-weight-bold"
								size="small"
								variant="elevated"
								color="primary"
							>
								<span>{{ getTotalByCat(category.id) }}</span>
							</v-chip>
						</template>
					</div>
				</template>
				<template
					v-if="!switchToCategory"
				>
					<div
						class="d-flex flex-row align-center ga-1"
						v-for="stage in stages"
					>
						<template v-if="getTotal(stage.value) > 0">
							<pre>{{ $t(stage.title) }}:</pre>
							<v-chip
								:prepend-icon="stage.icon"
								:color="stage.color"
								class="font-weight-bold"
							>: <span class="pl-2">{{ getTotal(stage.value) }}</span>
							</v-chip>
						</template>
					</div>
				</template>
			</div>
			<v-spacer/>
			<v-btn
				@click="onPrint"
				variant="tonal"
				rounded
				text="print"
				append-icon="mdi-printer"
			/>
		</template>
		<template #header.categoryId="{column}">
			{{ column.title }} / <b class="text-indigo">{{ $t('model') }}</b>
		</template>
		<template #header.avatarUrl="{column}">
			<b class="mr-1">{{ column.title }}</b>
			<v-icon
				icon="$photo"
				size="large"
			/>
		</template>
		<template #header.stage="{column}">
			<div class="fill-height border-e border-s d-flex align-center justify-center"><b>{{ column.title }}</b>
			</div>
		</template>
		<template #header.updatedAt>
			<div class="d-flex flex-row ga-2 align-center justify-center">
				<v-btn-toggle
					density="compact"
					border
					mandatory
					divided
					v-model="viewDateType"
				>
					<v-btn
						prepend-icon="mdi-calendar-plus"
						size="small"
						value="created"
						:text="$t('create')"
					/>
					<v-btn
						size="small"
						value="updated"
						:text="$t('edit')"
					/>
				</v-btn-toggle>
				<v-btn
					variant="text"
					icon="mdi-sort"
					v-if="sortDirection == 'asc'"
					@click="sortDirection = 'desc'"
				></v-btn>
				<v-btn
					variant="text"
					icon="mdi-sort"
					v-if="sortDirection == 'desc'"
					@click="sortDirection = 'asc'"
				></v-btn>
			</div>
		</template>
		
		<template #header.modelingStaff="{column}">
			<span class="pr-1">{{ column.title }}</span>
			<v-icon
				size="small"
				icon="$designer"
			/>
		</template>
		
		<template #item.index="{index}">
			<b>{{ (currentPage - 1) * itemPerPage + index + 1 }}.</b>
		</template>
		<template #item.categoryId="{value}">
			<LogicJewelryCategory
				v-if="value"
				:id="value"
				#default="{ description, parent, code}"
			>
				<v-chip
					size="small"
					class="font-weight-bold"
				>{{ parent ? parent?.description : description }}
				</v-chip>
				<div class="text-indigo text-caption mt-1"><b>{{ code }}-</b>{{ description }}</div>
			</LogicJewelryCategory>
		</template>
		<template #item.customerId="{value, item}">
			<LogicCustomer
				:id="value"
				#default="{customerName, group}"
			>
				<div class="d-flex flex-column ga-2">
					<div><b>{{ group }}</b>-<span>{{ customerName }}</span></div>
					<div
						v-if="item.orderNumber"
						class="text-caption"
					>{{ $t('orderNumber') }} :
						<v-hover #default="{props, isHovering}">
							<b
								v-bind="props"
								class="text-indigo cursor-pointer text-body-2 font-weight-bold"
								:class="{'text-decoration-underline': isHovering}"
							>{{ item.orderNumber }}</b>
						</v-hover>
					</div>
				</div>
			</LogicCustomer>
		
		</template>
		<template #item.avatarUrl="{value, item}">
			<div class="py-1 d-flex flex-row justify-center align-center ga-1">
				<UtilImage
					:width="120"
					:height="80"
					:src="value"
					:dialog="true"
				/>
				<div class="d-flex flex-column align-center justify-space-between">
					<v-btn
						color="accent"
						variant="text"
						icon="$photo"
						@click="photoUrls(item)"
					/>
				</div>
			</div>
		</template>
		<template #item.jewelry="{item}">
			<div
				class="d-flex flex-column align-start"
			>
				<v-badge
					:color="gradeMap[item.grade]?.color"
					:content="item.grade"
					:model-value="!!(item.grade)"
					floating
				><span class=" text-start text-primary font-weight-bold">{{
						item.jewelryCode
					}}</span></v-badge>
				<div class="d-flex flex-row align-center">
					<UtilMaterialView
						:code="item.materialCode"
						:level="item.netLevel"
					/>
					<v-menu location="end">
						<template
							#activator="{props}"
						>
							<v-btn
								v-if="item.referenceCode"
								size="x-small"
								icon="mdi-history"
								v-bind="props"
							/>
						</template>
						<v-card
							class="px-2 py-1 text-caption"
							color="primary"
						>
							<UseClipboard
								v-slot="{copy, copied}"
								:source="item.referenceCode"
							>
								{{ item.referenceCode }}
								<v-btn
									color="white"
									variant="text"
									:icon="copied ? 'mdi-clipboard-check':'mdi-clipboard-outline'"
									@click="copy()"
									size="small"
								/>
							</UseClipboard>
						</v-card>
					</v-menu>
				</div>
				<div class="">
					<span>{{ $t('weight') }}</span>:
					<v-chip
						variant="tonal"
						size="small"
						class="font-weight-bold"
						:color="item.updatedWeight ? 'primary' : 'error'"
					>{{ formatNumber(item.updatedWeight) }}
					</v-chip>
				</div>
			</div>
		</template>
		<template #item.complements="{value}">
			<v-badge
				v-if="value.length>0"
				:content="value.length"
				color="error"
			>
				<v-icon
					color="indigo"
					icon="mdi-lock"
					size="x-large"
				></v-icon>
			</v-badge>
		</template>
		<template #item.modelingStaff="{value}">
			
			<div class="d-flex flex-row justify-end">
				<StateStaff
					v-if="value"
					:code="value"
					#="{staff}"
				>
					<v-card
						min-width="190"
						class="d-flex flex-row align-center justify-space-between"
					>
						<v-avatar
							size="55"
							:image="useImageUrl(staff?.avatarUrl, 100, 100)"
						/>
						<div class="d-flex flex-column align-end flex-fill">
							<div class="text-body-2">{{ staff?.name }}</div>
							<div class="text-caption font-weight-bold text-end">{{ value }}</div>
						</div>
					</v-card>
				</StateStaff>
			</div>
		</template>
		<template #item.deadline="{value}">
			<UtilDateView
				v-if="value"
				format="DD/MM/YYYY"
				:date="value"
			/>
		</template>
		<template #item.updatedAt="{item}">
			<UtilUserCreatedByProfile
				v-if="item[viewDateType+'ByProfile']"
				:item="item[viewDateType+'ByProfile']"
				:date="item[viewDateType+'At']"
				:width="210"
				:show-time-ago="true"
			/>
		</template>
		
		<template #item.createdByProfile="{value}">
			<UtilUserCreatedByProfile
				v-if="value"
				:item="value"
				:show-time-ago="true"
			
			/>
		</template>
		
		<template #item.stage="{value, item}">
			<div
				class="d-flex justify-center border-e border-s fill-height"
				@click="timeline(item)"
			>
				<JewelryStageStatus
					:value
				/>
			</div>
		</template>
		<template #item.stageStatus="{value}">
			<JewelryStageCurrent
				size="small"
				:value
			/>
		</template>
		<template #item.detail="{item}">
			<v-btn
				@click="detail(item)"
				variant="text"
				icon="mdi-information-slab-box"
			/>
		</template>
	</v-data-table>
	<v-dialog
		v-model="dialog"
		width="auto"
	>
		<component
			:is="componentDialog"
			v-bind="eventAndPropDialog.prop"
			v-on="eventAndPropDialog.event"
		/>
	</v-dialog>
</template>

<style scoped>

</style>