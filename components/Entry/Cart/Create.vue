<script
	setup
	lang="ts"
>
const {push} = useRouter();
const prop = defineProps<{
	details: any[],
	entryCategoryId: number;
	jeweller: string;
	spare: string;
	init: string;
}>();
const emit = defineEmits<{
	(e: 'close', res: null): void;
}>()
const submitFormData = ref<any>({
	remark: null,
	reference: null,
	categoryId: null,
	photoUrls: null,
	materialCode: null,
	netLevel: null,
	note: null,
	parentId: null,
	jewellerIds: [],
	autoClose: false,
	details: []
});
const filterStaff = ref<any>({
	positionId: null,
	search: null
});
const positionMap = useStaff().positionMap()
const photos = ref<any[]>([]);
const loading = ref(false);
const jewellers = ref()

const uploaded = (event: any) => {
	photos.value.push(event);
}
const remove = (event: any, index: number) => {
	photos.value.splice(index, 1);
}

const filteredStaffs = (items: any) => {
	let list = items;
	if (filterStaff.value.positionId) {
		list = list.filter((item: any) => item.positionId == filterStaff.value.positionId)
	}
	if (filterStaff.value.search) {
		list = list.filter((fi: any) => {
			return (fi.fullName + (fi.code || ''))
				.toLowerCase()
				.includes(filterStaff.value.search.toLowerCase().toLocaleString().trim())
		});
	}
	return list;
}
const mapCountEntry = ref<any>({});
const loadingStaff = ref(false);
const getCountEntryByJewellerId = async () => {
	loadingStaff.value = true;
	const data = await useEntry().countByJewellerId();
	if (data) {
		data.forEach(b => {
			mapCountEntry.value[b?.jewellerId] = b.count;
		})
	}
	loadingStaff.value = false;
};
const colorCount = (value: number) => {
	if (value > 10) {
		return 'error';
	}
	if (value > 7) {
		return 'warning';
	}
	if (value > 4) {
		return 'indigo'
	}
	if (value > 0) {
		return 'green'
	}
}
const onSubmit = async () => {
	loading.value = true;
	const keysToSelect = ['jewelryId', 'weightInit', 'weightJeweller', 'weightSpare', 'photoUrl', 'note'];
	prop.details.forEach((item: any) => {
		const selectedObject = Object.fromEntries(
			Object.entries(item).filter(([key]) => keysToSelect.includes(key))
		);
		submitFormData.value.details.push(selectedObject);
	})
	
	submitFormData.value.castRemark = prop.details[0].castRemark;
	submitFormData.value.castEntryNumber = prop.details[0].castEntryNumber;
	submitFormData.value.categoryId = prop.entryCategoryId;
	submitFormData.value.photoUrls = photos.value.join(';');
	submitFormData.value.materialCode = prop.details[0].materialCode;
	submitFormData.value.netLevel = prop.details[0].netLevel;
	if (jewellers.value && jewellers.value.length > 0) {
		submitFormData.value.jewellerIds = jewellers.value.map((item: any) => item.id)
	}
	const res = await useEntry().add(submitFormData.value);
	if (res) {
		emit('close', null)
		await push({
			name: 'entry-list',
			query: {
				entryNumber: res.entryNumber,
			}
		})
	}
}
onMounted(() => {
	getCountEntryByJewellerId()
})
</script>

<template>
	<LogicEntryCategory
		:id="entryCategoryId"
		#="{isPhotoRequired}"
	>
		<UtilDialogCard
			icon="check-circle-outline"
			:title="$t('confirmCreateEntry')"
			@close="emit('close', null)"
		>
			<div class="d-flex flex-row">
				<v-sheet
					width="820"
					class="text-body-2 pa-2 d-flex flex-column ga-2"
				>
					<LogicEmployeeMulti
						#default="{staffs, positions}"
					>
						<div class="text-center">{{ $t('set') + $t('jeweller') }}</div>
						<v-divider/>
						<div class="text-center">
							<v-slide-group
								v-model="filterStaff.positionId"
								show-arrows
								:max-width="820"
							>
								<v-slide-group-item
									v-for="position in positions"
									:key="position"
									:value="position"
									#="{isSelected, toggle}"
								>
									<v-btn
										class="mr-1"
										:class="isSelected ? 'font-weight-bold' : undefined"
										rounded
										v-if="position"
										:color="isSelected ? 'red' : ''"
										variant="tonal"
										@click="toggle"
									>{{ positionMap[position]?.title }}
									</v-btn>
								</v-slide-group-item>
							</v-slide-group>
						</div>
						<div>
							<v-text-field
								hide-details
								append-inner-icon="$search"
								v-model="filterStaff.search"
							/>
						</div>
						<v-divider/>
						<v-data-iterator
							:loading="loadingStaff"
							:items-per-page="filteredStaffs(staffs).length"
							:items="filteredStaffs(staffs)"
							return-object
							v-model="jewellers"
						>
							<template #loader>
								<UtilLoading/>
							</template>
							<template #default="{items, toggleSelect, isSelected}">
								<v-sheet
									:height="600"
									class="d-flex flex-row flex-wrap ga-2 overflow-y-auto align-content-start"
								>
									<v-card
										width="190"
										class="pa-2"
										border
										v-for="staff in items"
										:class="isSelected(staff) ? 'bg-indigo-lighten-5' : ''"
										@click="toggleSelect(staff)"
									>
										<div class="d-flex flex-row justify-space-between">
											<div class="d-flex flex-column ga-1">
												<span class="text-caption">{{ staff.raw.code }}</span>
												<h3>{{ staff.raw.fullName }}</h3>
												<pre
													v-if="staff.raw.positionId"
													class="text-indigo"
												>{{ positionMap[staff.raw.positionId].title }}</pre>
											</div>
											<div>
												<v-avatar
													tile
													size="60"
												>
													<UtilImage
														:cover="false"
														:src="staff.raw.avatarUrl"
														:width="130"
														:height="150"
													/>
												</v-avatar>
											</div>
										</div>
										<div class="d-flex flex-row justify-space-between align-center mt-2">
											<span>{{ $t('jw') + $t('doing') }}:</span>
											<v-chip
												v-if="mapCountEntry[staff.raw.id] && mapCountEntry[staff.raw.id] >0"
												label
												size="small"
												:color="colorCount(mapCountEntry[staff.raw.id])"
												variant="elevated"
											>x{{ mapCountEntry[staff.raw.id] }}
											</v-chip>
										</div>
									</v-card>
								</v-sheet>
							</template>
						</v-data-iterator>
					</LogicEmployeeMulti>
				</v-sheet>
				<v-sheet
					width="400"
					class="pa-3 d-flex ga-1 d-flex flex-column justify-start text-body-2"
					border
					rounded
				>
					<div class="d-flex flex-row align-center justify-space-between pa-2">
						<pre>{{ $t('weightInit') }}:</pre>
						<b>{{ init }}</b>
					</div>
					<div class="d-flex flex-row align-center justify-space-between pa-2">
						<pre>{{ $t('weightSpare') }}:</pre>
						<b class="text-error">{{ spare }}</b>
					</div>
					<div class="d-flex flex-row align-center justify-space-between pa-2">
						<pre>{{ $t('weightJeweller') }}:</pre>
						<b>{{ jeweller }}</b>
					</div>
					<div class="d-flex flex-row align-start justify-space-between pa-2">
						<pre>{{ $t('set') + $t('jeweller') }}:</pre>
						<v-sheet
							max-width="260"
							min-height="100"
							class="d-flex flex-row flex-wrap align-center justify-end align-content-start ga-1"
						>
							<v-chip
								v-for="(j, i) in jewellers"
								:key="j.id"
								closable
								@click:close="jewellers.splice(i, 1)"
							>{{ j.fullName }}
							</v-chip>
						</v-sheet>
					</div>
					<v-sheet
						min-height="40"
						class="d-flex flex-row justify-space-between align-center"
					>
						<h4>រូបភាព លើជញ្ជីងសរុប ឫផ្សេងៗ</h4>
						<div>
							<v-alert
								color="error"
								variant="tonal"
								density="compact"
								border="start"
								v-if="isPhotoRequired && photos.length == 0"
							>
								<v-icon
									icon="mdi-image-lock-outline"
									size="20"
								/>
								<span>ទាញទារដាករូបភាព!</span>
							</v-alert>
						</div>
					</v-sheet>
					<UtilUploadMulti
						:height="300"
						:no-select="true"
						@update:uploaded="uploaded"
						@update:remove="remove"
					/>
					<div class="mt-3">
						<v-textarea
							rows="2"
							:label="$t('note') + $t('entry')"
							v-model="submitFormData.note"
						/>
					</div>
				</v-sheet>
			</div>
			<template #submit>
				<v-btn
					:loading
					:disabled="(isPhotoRequired && photos.length == 0)"
					@click="onSubmit"
					color="primary"
					variant="elevated"
				>Submit
				</v-btn>
			</template>
		</UtilDialogCard>
	</LogicEntryCategory>
</template>

<style scoped>

</style>