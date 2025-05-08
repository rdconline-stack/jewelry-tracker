<script
	setup
	lang="ts"
>
import type {Header} from "~/types/type";

const prop = defineProps<{ items: any[], height: number }>();
const emit = defineEmits<{
	(e: 'pick', item: any): void;
	(e: 'paper', item: any): void;
	(e: 'jewelries', item: any): void;
}>()
const sort = defineModel<'desc' | 'asc'>('sort', {
	default: 'desc',
})


const headers: readonly Header[] = [
	{
		title: $t('index'),
		key: 'index',
		sortable: false,
		width: 20
	},
	{
		title: $t('latestUpdate'),
		key: 'updatedAt',
		sortable: false,
		width: 200,
		align: 'center'
	},
	{
		title: $t('castDate'),
		key: 'castDate',
		sortable: false,
		width: 200,
		align: 'center'
	},
	{
		title: $t('castNumber'),
		key: 'entryNumber',
		sortable: false,
		align: 'start',
		width: 120
	},
	{
		title: $t('handleBy'),
		key: 'handleBy',
		sortable: false,
		align: 'center',
		width: 160
	},
	{
		title: $t('jw') + $t('finish'),
		key: 'totalCount',
		sortable: false,
		width: 120,
		align: 'center'
	},
	{
		title: $t('weight') + $t('jw') + $t('cut'),
		key: 'weightJewelry',
		sortable: false,
		width: 120,
		align: 'start',
	},
	{
		title: $t('entry') + $t('summary'),
		key: 'entry',
		sortable: false,
		align: 'center',
		children: [
			
			{
				title: $t('weight') + $t('spare'),
				key: 'entryWeightSpare',
				sortable: false,
				align: 'start'
			},
			{
				title: $t('weight') + $t('debris'),
				key: 'entryWeightRemainingMaterialAudit',
				sortable: false,
				align: 'center'
			},
			{
				title: $t('weight') + $t('return'),
				key: 'entryWeightRemainingMaterial',
				sortable: false,
				align: 'end',
				width: 150
			},
			{
				title: $t('weight') + $t('loss'),
				key: 'entryWeightLoss',
				sortable: false,
				align: 'end',
				width: 150
			},
		]
	},
	
	{
		title: $t('statement'),
		key: 'statement',
		sortable: false,
		align: 'center',
		width: 180
	},
];

onMounted(() => {
	useJewelry().stages()
})
</script>

<template>
	<v-data-table-virtual
		fixed-header
		density="compact"
		hover
		:headers
		:items
		:height="$vuetify.display.height - height"
	>
		<template #no-data>
			<UtilEmpty/>
		</template>
		<template #item.updatedAt="{item}">
			<UtilUserCreatedByProfile
				:date="item.updatedAt"
				:item="item.updatedByProfile"
				:show-time-ago="true"
			/>
		</template>
		<template #header.castDate="{column}">
			<div class="d-flex flex-row justify-center font-weight-bold align-center ">
				<span class="text-indigo">{{ column.title }}</span>
				<v-btn
					v-if="sort == 'desc'"
					variant="text"
					size="small"
					icon="mdi-arrow-down"
					@click="sort = 'asc'"
				/>
				<v-btn
					v-if="sort == 'asc'"
					variant="text"
					size="small"
					icon="mdi-arrow-up"
					@click="sort = 'desc'"
				/>
			</div>
		</template>
		<template #item.castDate="{value}">
			<div class="d-flex flex-row justify-center">
				<UtilDateView
					v-if="value"
					:date="value"
					format="DD/MM/YYYY"
				/>
			</div>
		</template>
		<template #item.entryNumber="{item, value}">
			<div
				class="d-flex flex-column  align-start"
			>
				<v-badge
					:model-value="item.isClosed"
					color="transparent"
					inline
					floating
				>
					<template #badge>
						<v-chip
							variant="flat"
							color="success"
							size="x-small"
							append-icon="$success"
							text="បានទូទាត់"
						></v-chip>
					</template>
					<v-chip
						size="small"
						color="primary"
						variant="elevated"
					>{{ item.remark }}
					</v-chip>
				</v-badge>
				<v-hover #default="{props, isHovering}">
					<pre
						@click="emit('paper', item)"
						v-bind="props"
						class="pl-2"
						:class="{'font-weight-bold cursor-pointer text-decoration-underline text-error': isHovering}"
					>{{ value }}</pre>
				</v-hover>
				<UtilMaterialView
					size="small"
					:code="item.materialCode"
					:level="item.netLevel"
				>{{ item.materialCode }}
				</UtilMaterialView>
			</div>
		</template>
		<template #item.handleBy="{item, value}">
			<div
				v-if="value"
				class="d-flex flex-column justify-center ga-1 py-1 align-center"
			>
				<v-avatar
					v-if="item.handleByProfile.avatarUrl"
					:image="useImageUrl(item.handleByProfile.avatarUrl, 120, 120)"
					size="large"
				>
				</v-avatar>
				<v-avatar
					v-else
					color="primary"
					class="border"
					variant="tonal"
					icon="mdi-account-circle"
					size="large"
				>
				</v-avatar>
				<pre
					class="text-caption cursor-pointer font-weight-bold"
				>{{ item.handleByProfile.fullName }}</pre>
			</div>
			<div
				v-else
				class="d-flex flex-column ga-1 align-center text-caption text-error"
			
			>
				{{ $t('notAssigned') }}
			</div>
		</template>
		<template #item.totalCount="{item, value}">
			<v-hover #default="{props, isHovering}">
				<div
					v-bind="props"
					class="rounded pa-2 cursor-pointer"
					@click="emit('jewelries', item)"
					:class="{'bg-orange-lighten-4':isHovering}"
				>
					<v-progress-circular
						:rotate="360"
						:model-value="percent(item.totalFinished, item.totalCount)"
						:color="colorPercent(percent(item.totalFinished, item.totalCount))"
						size="65"
						width="8"
					>
						<template #default>
							<b>{{ item.totalFinished }}</b>/{{ value }}
						</template>
					</v-progress-circular>
				</div>
			</v-hover>
		</template>
		<template #item.weightJewelry="{ value}">
			<b class="text-indigo">{{ formatNum(value) }}</b>
		</template>
		<template #header.entry="{column}">
			<div class="fill-height bg-indigo-lighten-5  align-center justify-center d-flex flex-row">
				{{ column.title }}
			</div>
		</template>
		<template #header.entryWeightSpare="{column}">
			<div class="fill-height border-s d-flex  flex-row  d-flex align-center pl-5">
				{{ column.title }}
			</div>
		</template>
		<template #item.entryWeightSpare="{value}">
			<div class="fill-height border-s d-flex  flex-row  d-flex align-center pl-5">
				<span v-if="value">{{ formatNum(value) }}</span>
			</div>
		</template>
		<template #header.entryWeightRemainingMaterial="{column}">
			<div class="fill-height d-flex flex-row justify-center  d-flex align-center pl-5">
				{{ column.title }}
				<v-icon icon="mdi-arrow-bottom-left-thin"/>
			</div>
		</template>
		<template #item.entryWeightRemainingMaterial="{value}">
			<div class="fill-height  d-flex  flex-row justify-center  d-flex align-center pl-5">
				<span
					class="font-weight-bold text-body-2 text-indigo"
					v-if="value"
				>{{ formatNum(value) }}</span>
			</div>
		</template>
		<template #header.entryWeightRemainingMaterialAudit="{column}">
			<div class="fill-height d-flex flex-row justify-center  d-flex align-center pl-5">
				{{ column.title }}
				<v-icon icon="mdi-recycle-variant"/>
			</div>
		</template>
		<template #item.entryWeightRemainingMaterialAudit="{value}">
			<div class="fill-height  d-flex  flex-row justify-center  d-flex align-center pl-5">
				<v-chip
					size="small"
					prepend-icon="mdi-recycle"
					class="font-weight-bold"
					v-if="value"
				>{{ formatNum(value) }}
				</v-chip>
			</div>
		</template>
		<template #header.entryWeightLoss="{column}">
			<div class="fill-height border-e d-flex text-error flex-row justify-end d-flex align-center mr-0 pr-5">
				{{ column.title }}
				<v-icon icon="mdi-alert-octagram-outline"/>
			</div>
		</template>
		<template #item.entryWeightLoss="{value}">
			<div class="fill-height d-flex flex-column justify-center border-e mr-0 pr-5">
				<span v-if="value < 0">លើស</span>
				<b
					class="text-error"
					v-if="value"
				>{{ formatNum(Math.abs(value)) }}</b>
			</div>
		</template>
		<template #item.statement="{item}">
			<div
				class="border rounded-xl cursor-pointer py-3"
				@click="emit('pick', item)"
			>
				<div v-if="item.statementApprovedCount || item.statementPendingCount">
					<b>{{
							item.statementApprovedCount
						}} / </b>
					{{
						item.statementPendingCount + item.statementApprovedCount
					}}
				</div>
				<div v-else>
					<div class="text-error">{{ $t('emptyStatement') }}</div>
				</div>
			</div>
		
		</template>
	</v-data-table-virtual>
</template>

<style scoped>

</style>