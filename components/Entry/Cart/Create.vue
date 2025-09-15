<script
	setup
	lang="ts"
>
const {push} = useRouter();
const prop = defineProps<{
	details: any[],
	entryCategoryId: number;
	jeweller: number;
	spare: number;
	init: number;
}>();
const emit = defineEmits<{
	(e: 'close', res: null): void;
	(e: 'updated', res: any): void;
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
const photos = ref<any[]>([]);
const loading = ref(false);
const jewellers = ref<any[]>([])

const uploaded = (event: any) => {
	photos.value.push(event);
}
const remove = (event: any, index: number) => {
	photos.value.splice(index, 1);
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
		emit('close', null);
		emit('updated', res.entryNumber);
		await push({
			name: 'entry',
			query: {
				entryNumber: res.entryNumber,
			}
		})
	}
}
</script>

<template>
	<LogicEntryCategory
		:id="entryCategoryId"
		#="{isPhotoRequired, title, icon, color}"
	>
		<UtilDialogCard
			icon="check-circle-outline"
			:title="$t('confirmCreateEntry')"
			@close="emit('close', null)"
		>
			<template #header>
				<v-chip
					variant="elevated"
					label
					:text="title"
					:color
					:append-icon="icon"
				></v-chip>
			</template>
			<div class="d-flex flex-row">
				<div
					class="pa-1"
				>
					<Jeweller
						:height="650"
						v-model="jewellers"
					/>
				</div>
				<v-sheet
					width="400"
					class="pa-3 d-flex ga-1 d-flex flex-column justify-start text-body-2"
					border
					rounded
				>
					<div class="d-flex flex-row align-center justify-space-between pa-2">
						<pre>{{ $t('weightInit') }}:</pre>
						<b>{{ formatNum(init) }}</b>
					</div>
					<div class="d-flex flex-row align-center justify-space-between pa-2">
						<pre>{{ $t('weightSpare') }}:</pre>
						<b class="text-error">{{ formatNum(spare) }}</b>
					</div>
					<div class="d-flex flex-row align-center justify-space-between pa-2">
						<pre>{{ $t('weightJeweller') }}:</pre>
						<b>{{ formatNum(jeweller) }}</b>
					</div>
					<div class="d-flex flex-row align-start justify-space-between pa-2">
						<pre>{{ $t('set') + $t('jeweller') }}:</pre>
						<v-sheet
							max-width="260"
							min-height="80"
							class="d-flex flex-row flex-wrap align-center justify-end align-content-start ga-1"
						>
							<v-chip
								v-for="(j, i) in jewellers"
								:key="j.id"
								closable
								@click:close="jewellers.splice(i, 1)"
							>{{ j?.fullName }}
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
					:disabled="(isPhotoRequired && photos.length == 0) || loading"
					@click="loading ? undefined : onSubmit()"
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