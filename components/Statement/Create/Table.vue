<script
	setup
	lang="ts"
>

import {PrintEntry} from "#components";

const castId = defineModel('cast-id', {
	default: null,
	required: true,
})
const {
	data,
	status
} = await useLazyAsyncData('entry-by-cast', () => useEntry().listByCastId(castId.value), {
	immediate: false,
	watch: [castId]
})

const headers: readonly any[] = [
	{
		title: $t('index'),
		key: 'index',
		sortable: false,
		maxWidth: 20,
	},
	{
		title: $t('category'),
		key: 'categoryId',
		sortable: false,
		width: 140,
	},
	{
		title: $t('quantity') + $t('jw'),
		key: 'totalCount',
		sortable: false,
		align: 'center'
	},
	{
		title: $t('weightInit'),
		key: 'weightInit',
		sortable: false,
		align: 'start'
	},
	{
		title: $t('weight') + $t('spare'),
		key: 'weightSpare',
		sortable: false,
		align: 'center'
	},
	{
		title: $t('weight') + $t('add'),
		key: 'weightAdd',
		sortable: false,
		align: 'center',
		value: (item: any) => formatNumber(item.weightAddedMaterial + item.weightAddedStone),
	},
	{
		title: $t('remain') + $t('jeweller'),
		key: 'materialStone',
		sortable: false,
		align: 'center',
		value: (item: any) => formatNumber(item.weightRemainingMaterial + item.weightRemainingStone)
	},
	{
		title: $t('debris') + ' ♻',
		key: 'debris',
		sortable: false,
		align: 'center',
		value: (item: any) => formatNumber(item.weightRemainingMaterialAudit)
	},
	{
		title: $t('weight') + $t('accept'),
		key: 'weightUpdate',
		sortable: false,
		align: 'end'
	},
	{
		title: $t('weight') + $t('loss'),
		key: 'weightLoss',
		sortable: false,
		align: 'end'
	},
	{
		sortable: false,
		align: 'center',
		key: 'updatedAt',
		width: 250
	}
];


const component = shallowRef();
const eventAndProp = shallowRef({
	prop: {},
	event: {}
})
const dialog = ref(false);
const userState = ref<'created' | 'closable'>('created');

const detailEntry = (item: any) => {
	eventAndProp.value = {
		prop: {
			item,
			hideFooter: true,
			previewState: true
		},
		event: {
			close: () => {
				dialog.value = false
			}
		}
	}
	component.value = PrintEntry;
	dialog.value = true;
}

</script>

<template>
	<v-data-table-virtual
		:headers
		:loading="status == 'pending'"
		:items="<any[]>data || []"
		hover
		class="text-body-2"
	>
		<!--		<template #top>-->
		<!--			<LogicUser-->
		<!--				-->
		<!--				:user-ids="summary ? summary.createdBys : []"-->
		<!--				#="{filteredUsers}"-->
		<!--			>-->
		<!--				<div class="d-flex flex-row align-center ga-2 px-2 pb-2">-->
		<!--					<div-->
		<!--						class="pt-2"-->
		<!--					>-->
		<!--						<v-select-->
		<!--							label="អ្នកបង្កើតបញ្ជី"-->
		<!--							chips-->
		<!--							min-width="200"-->
		<!--							max-width="500"-->
		<!--							multiple-->
		<!--							hide-details-->
		<!--							:items="filteredUsers"-->
		<!--							item-title="fullName"-->
		<!--							item-value="id"-->
		<!--							clearable-->
		<!--							v-model="filter.createdBys"-->
		<!--						>-->
		<!--							<template #item="{props, item}">-->
		<!--								<v-list-item-->
		<!--									class="border-b"-->
		<!--									v-bind="props"-->
		<!--								>-->
		<!--									<template #append>-->
		<!--										<v-avatar size="45">-->
		<!--											<UtilImage-->
		<!--												v-if="item.raw.avatarUrl"-->
		<!--												:cover="true"-->
		<!--												:src="item.raw.avatarUrl"-->
		<!--											/>-->
		<!--											<v-img-->
		<!--												v-else-->
		<!--												src="no-avatar.jpg"-->
		<!--											/>-->
		<!--										</v-avatar>-->
		<!--									</template>-->
		<!--								</v-list-item>-->
		<!--							</template>-->
		<!--						</v-select>-->
		<!--					</div>-->
		<!--					<v-responsive-->
		<!--						max-width="220"-->
		<!--						class="pt-2"-->
		<!--					>-->
		<!--						<v-select-->
		<!--							:items="categories"-->
		<!--							:label="$t('category')"-->
		<!--							item-value="id"-->
		<!--							hide-details-->
		<!--							clearable-->
		<!--							v-model="filter.categoryId"-->
		<!--						/>-->
		<!--					</v-responsive>-->
		<!--					<v-responsive-->
		<!--						max-width="220"-->
		<!--						class="pt-2"-->
		<!--					>-->
		<!--						<v-text-field-->
		<!--							:label="$t('search')"-->
		<!--							hide-details-->
		<!--							append-inner-icon="$search"-->
		<!--							v-model="filter.entryNumber"-->
		<!--							@keydown.enter="()=>{-->
		<!--											onFilter(filter);-->
		<!--											currentPage=1-->
		<!--										}"-->
		<!--						/>-->
		<!--					</v-responsive>-->
		<!--					<div class="pt-2">-->
		<!--						<v-btn-->
		<!--							:loading-->
		<!--							:disabled="loading"-->
		<!--							icon="$search"-->
		<!--							@click="onFilter(filter)"-->
		<!--						></v-btn>-->
		<!--					</div>-->
		<!--				</div>-->
		<!--			</LogicUser>-->
		<!--			<v-divider/>-->
		<!--		</template>-->
		<template #no-data>
			<UtilEmpty :text="$t('noData')"/>
		</template>
		<template #loading>
			<UtilLoading/>
		</template>
		<template #item.index="{index}">
			<b>{{ index + 1 }}.</b>
		</template>
		<template #item.categoryId="{value, item}">
			<v-hover #default="{props, isHovering}">
				<div
					v-bind="props"
					:class="{'text-decoration-underline cursor-pointer text-primary':isHovering}"
					@click="detailEntry(item)"
				>{{ item.entryNumber }}
				</div>
				<LogicEntryCategory
					:id="value"
					#default="{title,icon,color}"
				>
					<div class="text-caption font-weight-bold">{{ title }}</div>
				</LogicEntryCategory>
			</v-hover>
		</template>
		<template #item.entryNumber="{value, item}">
		
		</template>
		<template #header.totalCount="{column}">
			<v-icon icon="$jewelry"/>
			<b>{{ column.title }}</b>
		</template>
		<template #item.totalCount="{value}">
			<v-chip
				color="primary"
				class="font-weight-bold"
			>x{{ value }}
			</v-chip>
		</template>
		<template #header.weightInit="{column}">
			<div class="d-flex flex-column align-center ga-1"><span>{{ column.title }}</span>
				<v-icon icon="mdi-arrow-top-right-thin-circle-outline"/>
			</div>
		</template>
		<template #item.weightInit="{value}">
			<strong class="text-indigo">{{ formatNum(value, 'standard', 1) }}</strong>
		</template>
		<template #header.weightSpare="{column}">
			<div class="d-flex flex-column align-center ga-1"><span>{{ column.title }}</span>
				<v-icon icon="mdi-barley"/>
			</div>
		</template>
		<template #item.weightSpare="{value}">
			<span class="text-indigo-accent-2">{{ formatNum(value, 'standard', 1) }}</span>
		</template>
		<template #header.weightAdd="{column}">
			<div class="d-flex flex-column align-center ga-1"><span>{{ column.title }}</span>
				<v-icon icon="mdi-plus-circle"/>
			</div>
		</template>
		<template #item.weightAdd="{value}">
			<span class="text-indigo-accent-4">{{ formatNum(value, 'standard', 1) }}</span>
		</template>
		<template #header.weighReturn="{column}">
			<div class="d-flex flex-row justify-center align-center ga-1"><span>{{ column.title }}</span>
				<v-icon icon="mdi-reload-alert"/>
			</div>
		</template>
		<template #header.weightUpdate="{column}">
			<div class="d-flex flex-column align-center ga-1"><span>{{ column.title }}</span>
				<v-icon icon="mdi-arrow-bottom-left-thin-circle-outline"/>
			</div>
		</template>
		<template #item.weightUpdate="{value}">
			<strong>{{ formatNum(value, 'standard', 1) }}</strong>
		</template>
		<template #header.weightLoss="{column}">
			<div class="d-flex flex-column align-center ga-1 bg-error rounded pa-1"><span>{{
					column.title
				}}</span>
				<v-icon
					size="20"
					icon="mdi-alert"
				/>
			</div>
		</template>
		<template #header.debris="{column}">
			<v-chip
				color="orange"
				variant="flat"
			>{{ column.title }}
			</v-chip>
		</template>
		<template #item.weightLoss="{value,item}">
			<div>{{ item.castId }}</div>
			<span
				:class="value > 0 ? 'text-error' : ''"
			>
								{{ formatNum(Math.abs(value)) }}
							</span>
			<div
				v-if="value < 0"
				class="text-caption"
			>{{ $t('over') }}
			</div>
		</template>
		<template #header.updatedAt>
			<div>
				<v-btn-toggle
					density="compact"
					border
					mandatory
					divided
					color="indigo"
					v-model="userState"
				>
					<v-btn
						size="small"
						value="created"
						append-icon="$last"
						:text="$t('create')"
					/>
					<v-btn
						size="small"
						append-icon="mdi-check-circle-outline"
						value="updated"
						:text="$t('closable')"
					/>
				</v-btn-toggle>
			</div>
		</template>
		<template #item.updatedAt="{item}">
			<UtilUserCreatedByProfile
				:width="200"
				v-if="item[userState+'ByProfile']"
				:item="item[userState+'ByProfile']"
				:date="item[userState+'At']"
				:show-time-ago="true"
			/>
		</template>
		
		<template #bottom>
			<!--			<div-->
			<!--				v-if="counts"-->
			<!--				class="d-flex flex-row align-center ga-1 pl-2"-->
			<!--			>-->
			<!--				<div-->
			<!--					class="border-e"-->
			<!--					v-for="count in counts"-->
			<!--				>-->
			<!--					<LogicEntryCategory-->
			<!--						:id="count.categoryId"-->
			<!--						#="{title}"-->
			<!--					>-->
			<!--						<span>{{ title }}:</span>-->
			<!--						<v-chip-->
			<!--							color="indigo"-->
			<!--							size="small"-->
			<!--							class="font-weight-bold mx-1"-->
			<!--						>-->
			<!--							{{ count.count }}-->
			<!--						</v-chip>-->
			<!--					-->
			<!--					</LogicEntryCategory>-->
			<!--				</div>-->
			<!--			</div>-->
		</template>
	</v-data-table-virtual>
	<v-dialog
		v-model="dialog"
		width="auto"
	>
		<component
			:is="component"
			v-bind="eventAndProp.prop"
			v-on="eventAndProp.event"
		/>
	</v-dialog>
</template>

<style scoped>

</style>