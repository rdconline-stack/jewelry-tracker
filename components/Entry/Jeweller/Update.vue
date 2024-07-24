<script setup lang="ts">

const prop = withDefaults(defineProps<{
	entryDetail?: any
	width?: number;
}>(), {
	width: 120
});
const jewelers = ref<number[]>();
const staffs = useState<any[]>('staffs');
const positions = useState<any[]>('staffPositions');
const positionMap = useState<any>('staffPositionMap')
const dialog = ref(false);
const icon = ref('mdi-account-reactivate-outline');
const title = ref($t('setJeweler'));
const loading = ref(false);
const active = () => {
	dialog.value = true;
}
const filter = ref<any>({
	positionId: null,
	search: null
})
const staffFilter = computed(() => {
	let staffFilter = staffs.value;
	if (jewelers.value && jewelers.value.length > 0){
		staffFilter = staffFilter.filter(e => !jewelers.value?.includes(e.id));
	}
	if (filter.value.positionId) {
		staffFilter = staffFilter.filter((s: any) => s.positionId === filter.value.positionId);
	}
	if (filter.value.search) {
		staffFilter = staffFilter
			.filter((fi: any) => {
				return (fi.fullName + (fi.nickname || ''))
					.toLowerCase()
					.includes(filter.value.search.toLowerCase().toLocaleString().trim())
			});
	}
	return staffFilter;
})
const dialogAsk = ref(false);
const selected = ref<any>();
const isAdd = ref<boolean | null>();
const activeAdd = (add: boolean, item: any) => {
	isAdd.value = add;
	selected.value = item;
	dialogAsk.value = true;
}
const fetchAdd = async () => {
	loading.value = true
	if (isAdd.value === true){
		const res = await useEntry().upsertJeweller({
			entryId: prop.entryDetail.entryId,
			jewellerId: selected.value.id,
			jewelryId: prop.entryDetail.jewelryId
		});
		if (res) {
			jewelers.value?.push(selected.value.id);
		}
	}
	if (isAdd.value === false){
		const res = await useEntry().upsertJeweller({
			entryId: prop.entryDetail.entryId,
			jewellerId: selected.value.id,
			jewelryId: prop.entryDetail.jewelryId,
			isDeleted: true
		});
		if (res) {
			jewelers.value?.splice(jewelers.value?.findIndex(e=> e === selected.value.id), 1);
		}
	}
	
	loading.value = false;
	dialogAsk.value = false;
	
}
onMounted(()=>{
	jewelers.value = prop.entryDetail.jewellerIds;
})
</script>

<template>
	<v-hover #default="{props, isHovering}">
		<v-sheet
			v-bind="props"
			rounded
			border="dashed thin"
			:width
			:class="[isHovering ? 'bg-indigo-lighten-5': '' ,'pa-2 cursor-pointer']"
			@click="active"
		>
			<slot
				:jewelers="jewelers"
			/>
		</v-sheet>
	</v-hover>
	<v-dialog
		v-model="dialog"
		width="auto"
		no-click-animation
		persistent
	>
		<v-card width="500">
			<v-card-title class="text-body-2 d-flex flex-row align-center ga-2">
				<v-icon :icon/>
				<b>{{ title }}</b>
			</v-card-title>
			<v-divider/>
			<div class="pa-2 text-decoration-underline pb-0">{{ $t('set') }}</div>
			<v-row class="flex-wrap align-center align-baseline pt-2 pl-2" no-gutters>
				<v-col
					v-for="id in jewelers"
					cols="6"
				>
					<LogicStaff :id="id" #="{avatarUrl, fullName, positionId}">
						<v-card
							class="bg-indigo-lighten-5 pa-2 pr-0 d-flex flex-row justify-space-between ga-2 mr-2 mb-2"
							elevation="0"
						>
							<div>
								<v-avatar>
									<UtilImage v-if="avatarUrl" :src="avatarUrl"/>
									<v-icon color="error" v-if="!avatarUrl" icon="mdi-account-circle-outline"></v-icon>
								</v-avatar>
							</div>
							<div class="d-flex flex-column">
								<strong class="text-break">{{ fullName }}</strong>
								<div class="text-caption">{{ positionId ? positionMap[positionId].title : '' }}</div>
							</div>
							<v-spacer/>
							<v-btn size="small" variant="text" icon="$delete" @click="activeAdd(false, {
								id: id
							})"/>
						</v-card>
					</LogicStaff>
				</v-col>
			</v-row>
			<v-divider/>
			<v-row dense no-gutters class="pa-2">
				<v-col cols="5" class="pr-1">
					<v-select
						:label="$t('position')"
						variant="outlined"
						hide-details
						item-value="id"
						:items="positions"
						clearable
						v-model="filter.positionId"
					/>
				</v-col>
				<v-text-field
					:label="$t('search')"
					hide-details
					variant="outlined"
					v-model="filter.search"
				>
					<template #append-inner>
						<v-btn
							size="small"
							variant="text"
							icon="mdi-magnify"
						></v-btn>
					</template>
				</v-text-field>
			</v-row>
			<v-divider/>
			<v-virtual-scroll
				:items="staffFilter"
				height="500"
			>
				<template #default="{item}">
					<v-list-item
						class="border-b py-3"
						:title="item.fullName"
						:subtitle="item.positionId ? positionMap[item.positionId].title : ''"
					
					>
						<template #prepend>
							<v-avatar>
								<UtilImage v-if="item.avatarUrl" :src="item.avatarUrl"/>
								<v-icon color="error" v-if="!item.avatarUrl" icon="mdi-account-circle-outline"></v-icon>
							</v-avatar>
						</template>
						<template #append>
							<v-btn :text="$t('pick')" @click="activeAdd(true,item)"></v-btn>
						</template>
					</v-list-item>
				</template>
			</v-virtual-scroll>
			<v-card-actions>
				<v-btn
					:text="$t('close')"
					@click="dialog=false"
				/>
				<v-spacer/>
			</v-card-actions>
		</v-card>
		<v-dialog
			width="auto"
			v-model="dialogAsk"
		>
			<LogicStaff :id="selected.id" #="{avatarUrl, fullName}">
				<v-banner
				icon="mdi-printer"
				lines="one"
				rounded
			>
				<template #prepend>
					<v-avatar variant="text">
						<UtilImage v-if="avatarUrl" :src="avatarUrl"/>
						<v-icon color="error" v-if="!avatarUrl" icon="mdi-account-circle-outline"></v-icon>
					</v-avatar>
				</template>
				<v-banner-text :class=" ['pr-4',isAdd ? 'text-indigo' : 'text-error']">
					{{ isAdd ? $t('requireAskToAdd') : $t('requireAskToRemove')}}
					{{' ' + $t('jeweler') }}
					<b>{{ fullName }}</b> ?
				</v-banner-text>
				<v-banner-actions>
					<v-btn
						:color="isAdd ? 'indigo': 'error'"
						variant="flat"
						class="font-weight-bold"
						:text="isAdd ? $t('add') : $t('remove')"
						@click="fetchAdd"
						:loading
					/>
					<v-sheet width="5"/>
					<v-btn @click="dialogAsk = false">Cancel</v-btn>
				</v-banner-actions>
			</v-banner>
			</LogicStaff>
		</v-dialog>
	</v-dialog>
</template>

<style scoped>

</style>