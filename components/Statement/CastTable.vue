<script
	setup
	lang="ts"
>
import type {Header} from "~/types/type";

const prop = defineProps<{ items: any[], height: number }>();
const emit = defineEmits<{
	(e: 'pick', item: any): void;
}>()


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
		title: $t('jw'),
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
		align: 'start'
	},
	{
		title: $t('entry') + $t('jw'),
		key: 'entry',
		sortable: false,
		align: 'center',
	},
	// {
	// 	title: $t('entry') + $t('jw'),
	// 	key: 'entry',
	// 	sortable: false,
	// 	align: 'center',
	// 	children: [
	// 		{
	// 			title: $t('weight') + $t('init'),
	// 			key: 'weightInit',
	// 			sortable: false
	// 		},
	// 		{
	// 			title: $t('weight') + $t('spare'),
	// 			key: 'weightSpare',
	// 			sortable: false
	// 		},
	// 		{
	// 			title: $t('weight') + $t('add'),
	// 			key: 'weightAddedMaterial',
	// 			sortable: false
	// 		},
	// 		{
	// 			title: $t('weight') + $t('remain'),
	// 			key: 'weightRemaining',
	// 			sortable: false
	// 		},
	// 		{
	// 			title: $t('weight') + $t('debris'),
	// 			key: 'weightDebris',
	// 			sortable: false
	// 		},
	// 		{
	// 			title: $t('weight') + $t('loss'),
	// 			key: 'weightLoss',
	// 			sortable: false,
	// 			align: 'end'
	// 		}
	// 	]
	// },
	{
		
		key: 'action',
		sortable: false,
		align: 'end',
		width: 50
	}
];

onMounted(() => {
	useJewelry().stages()
})
</script>

<template>
	<v-data-table-virtual
		fixed-header
		density="comfortable"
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
		<template #item.entryNumber="{item, value}">
			<div class="d-flex flex-column ga-1 align-start">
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
						color="primary"
						variant="elevated"
					>{{ item.remark }}
					</v-chip>
				</v-badge>
				<pre
					class="text-caption cursor-pointer"
				>{{ value }}</pre>
			</div>
		</template>
		<template #item.handleBy="{item, value}">
			<v-hover #="{props, isHovering}">
				<div
					v-bind="props"
					v-if="value"
					class="d-flex flex-column justify-center ga-1 align-center"
					:class="{'bg-indigo rounded' :isHovering}"
				>
					<v-avatar size="large">
						<UtilImage :src="item.handleByProfile.avatarUrl"/>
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
			</v-hover>
		</template>
		<template #item.totalCount="{item, value}">
			<v-progress-circular
				:rotate="360"
				size="65"
				width="8"
				:model-value="percent(item.totalFinished, item.totalCount)"
				:color="colorPercent(percent(item.totalFinished, item.totalCount))"
			>
				<template #default>
					<b>{{ item.totalFinished }}</b>/{{ value }}
				</template>
			</v-progress-circular>
		</template>
		<template #item.weightJewelry="{ value}">
			<b class="text-indigo">{{ formatNum(value) }}</b>
		</template>
		<template #item.entry="{item}">
			<StatementEntryProgress :item/>
		</template>
		<template #item.action="{item}">
			<v-btn
				text="pick"
				@click="emit('pick', item)"
			/>
		</template>
	</v-data-table-virtual>
</template>

<style scoped>

</style>