<script setup lang="ts">
interface Props {
	entry: any;
}

const props = defineProps<Props>();
const emit = defineEmits(['close']);
const entryCategoryMap = await useEntryCategory().map();
const staffMap = await useStaff().map();
const selectedStaff = ref<any>(null);
const selectedJewelry = ref<number | null>(null);
const jewellers = ref<any[]>();
const jewellerIdByEntryId = ref<number[]>();
const loading = ref(false);
const loadingAdd = ref(false);
const title = ref<string>(`${$t('set')} ${$t('jeweller')}`)
const entryDetails = ref<any[]>();
const detailByEntryId = async () => {
    if (props.entry) {
        const res = await useEntry().detail({entryId: props.entry.id})
        if (res) {
            entryDetails.value = res;
        }
    }
}
onMounted(async () => {
	await getJeweller();
    await detailByEntryId();
})
const getJeweller = async () => {
	loading.value = true;
	const data = await useEntry().entryJewellers({entryId: props.entry.id});
	if (data) {
		jewellers.value = data;
		jewellerIdByEntryId.value = jewellers.value.map(value => value.jewellerId);
	}
	loading.value = false;
}
const getStaffEvent = (event: any) => {
	selectedStaff.value = event;
}
const upsertJeweller = async () => {
	loadingAdd.value = true;
	const res = await useEntry().upsertJeweller({
		jewellerId: selectedStaff.value,
		jewelryId: selectedJewelry.value,
		entryId: props.entry.id
	});
	if (res) {
		await getJeweller();
		selectedStaff.value = null;
		loadingAdd.value = false
	}
}
const clear = () => {
	selectedStaff.value = null;
}
const onRemove = async (id: Number, jewelryId) => {
	const res = await useEntry().upsertJeweller({
		entryId: props.entry.id,
		jewellerId: id,
		jewelryId: jewelryId,
		isDeleted: true,
	});
	if (res) {
		await getJeweller();
	}
}
</script>

<template>
	<v-card width="500">
		<v-card-title
			class="text-body-2 font-weight-bold"
		>
			{{ title }} (
			{{ entry.entryNumber }}
			<v-chip
				size="small"
				class="font-weight-bold"
				:append-icon="entryCategoryMap[entry.categoryId].icon"
				:text="entryCategoryMap[entry.categoryId].title"
				:color="entryCategoryMap[entry.categoryId].color"
			></v-chip>
			)
		</v-card-title>
		<v-divider></v-divider>
		<v-card-text class="pa-0">
            <UtilPickStaff
                class="flex-fill pa-2"
                variant="single"
                :label="$t('add') + ' ' +$t('jeweller')"
                :exclude-ids="jewellerIdByEntryId"
                @selected="getStaffEvent"
                @clear="clear"
            />
			<div class="pa-2 ga-2 d-flex align-center">
                <EntryFormSelectJewelry
                    :items="(entryDetails || [])"
                    v-model="selectedJewelry"
                />
				<v-btn
					variant="elevated"
					elevation="5"
					color="primary"
					:disabled="!selectedStaff"
					:loading="loadingAdd"
					@click="upsertJeweller"
				>{{ $t('add') }}
				</v-btn>
			</div>
			<v-list class="pa-0 overflow-y-auto" height="400">
				<v-overlay
					:model-value="loading"
					contained
				>
					<v-skeleton-loader
						width="500"
						height="68"
						type="list-item-two-line@1"
					>
					</v-skeleton-loader>
				</v-overlay>
				<template v-if="!jewellers || jewellers.length === 0">
					<v-divider></v-divider>
					<v-list-item class="d-flex align-center justify-center">
						<UtilEmpty :width="100"/>
					</v-list-item>
				</template>
				<template v-for="jw in jewellers">
					<v-list-item class="pa-4">
						<template #prepend>
							<v-avatar size="45">
								<UtilImage :src="staffMap[jw.jewellerId]?.avatarUrl || ''" size="45"/>
							</v-avatar>
						</template>
						<template #title>
							{{ staffMap[jw?.jewellerId]?.name || $t('undefined') }}
							{{
								`${staffMap[jw?.jewellerId]?.nickname ? '(' + staffMap[jw?.jewellerId].nickname + ')' : ''}`
							}}
						</template>
						<template #append>
							<v-btn
								append-icon="mdi-account-arrow-up"
								variant="tonal"
								color="error"
								:text="$t('remove')"
								@click="onRemove(jw.jewellerId, jw.jewelryId)"
							></v-btn>
						</template>
					</v-list-item>
					<v-divider></v-divider>
				</template>
			</v-list>
		</v-card-text>
		<v-divider></v-divider>
		<v-card-actions>
			<v-btn
				variant="text"
				:text="$t('close')"
				@click="emit('close', null)"
			></v-btn>
			<v-spacer></v-spacer>
		
		</v-card-actions>
	</v-card>
</template>

<style scoped>

</style>