<script setup lang="ts">

interface Props {
	entry: any;
}

const props = defineProps<Props>();
const emit = defineEmits(['close']);
const submitData = ref<any>({
    staffId: null,
    jewelryId: null
});
const jewellers = ref<any[]>();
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
const getJeweller = async () => {
	loading.value = true;
	const data = await useEntry().entryJewellers({entryId: props.entry.id});
	if (data) {
		jewellers.value = data;
	}
	loading.value = false;
}
const getStaffEvent = (event: any) => {
	submitData.value.staffId = event;
}
const upsertJeweller = async () => {
	loadingAdd.value = true;
	const res = await useEntry().upsertJeweller({
		jewellerId: submitData.value.staffId,
		jewelryId: submitData.value.jewelryId,
		entryId: props.entry.id
	});
	if (res) {
		await getJeweller();
		submitData.value.staffId = null;
		loadingAdd.value = false
	}
}
const clear = () => {
	submitData.value.staffId = null;
	submitData.value.jewelryId = null;
}
const onRemove = async (id: number, jewelryId: number | undefined | null) => {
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
const getJewelryCode = (jewelryId: number) => {
    if(entryDetails.value?.length) {
        const find = entryDetails.value.find((dt: any) => dt.jewelryId === jewelryId);
        return find?.jewelryCode;
    }
    return '';
}
const isValidJeweller = computed(() => {
    if(!jewellers.value?.length) {
        return !!submitData.value.staffId;
    }
    return jewellers.value.some((jw: any) => {
        return (
            jw.staffId !== submitData.value.staffId &&
            jw.jewelryId != submitData.value.jewelryId
        )
    });
});
onMounted(async () => {
    await getJeweller();
    await detailByEntryId();
})
</script>

<template>
	<v-card width="500">
		<v-card-title
			class="text-body-2 font-weight-bold"
		>
			{{ title }} (
			{{ entry.entryNumber }}
            <LogicEntryCategory :id="entry.categoryId" #="{icon, title, color}">
                <v-chip
                    size="small"
                    class="font-weight-bold"
                    :append-icon="icon"
                    :text="title"
                    :color="color"
                ></v-chip>
            </LogicEntryCategory>
			)
		</v-card-title>
		<v-divider></v-divider>
		<v-card-text class="pa-0">
            <UtilPickStaff
                class="flex-fill pa-2"
                variant="single"
                :label="$t('add') + ' ' +$t('jeweller')"
                @selected="getStaffEvent"
                @clear="clear"
            />
			<div class="pa-2 ga-2 d-flex align-center">
                <EntryFormSelectJewelry
                    :items="(entryDetails || [])"
                    v-model="submitData.jewelryId"
                />
				<v-btn
					variant="elevated"
					elevation="5"
					color="primary"
					:disabled="!isValidJeweller"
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
                    <LogicStaff :id="jw.jewellerId" #="{avatarUrl, nickname, fullName}" >
                        <v-list-item class="pa-4">
                            <template #prepend>
                                <v-avatar size="45">
                                    <UtilImage :src="avatarUrl || ''" size="45"/>
                                </v-avatar>
                            </template>
                            <template #title>
                                {{ fullName || $t('undefined') }}
                                {{ `${nickname ? '(' + nickname + ')' : ''}` }}
                            </template>
                            <template #subtitle>
                                {{getJewelryCode(jw.jewelryId)}}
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
                    </LogicStaff>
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