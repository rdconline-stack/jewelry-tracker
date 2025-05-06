<script
	setup
	lang="ts"
>
const prop = defineProps<{
	item: any
}>();
const emit = defineEmits<{
	(e: 'close', res: any): void
}>();

const loading = ref(false);

const stateView = ref<'preview' | 'form'>('preview');
const photoList = ref<any[]>([]);


const onRemovePhoto = (event: string) => {
	photoList.value.splice(photoList.value.indexOf(event), 1)
}
const onUploaded = (event: string) => {
	photoList.value.push(event);
}
const closeData = ref<any>({
	entryId: null,
	photoUrls: null,
	note: null,
	isClosed: true
});


const onSubmitClose = async () => {
	loading.value = true;
	closeData.value.entryId = prop.item.id;
	closeData.value.photoUrls = photoList.value.join(';')
	const res = await useEntry().toggleCloseProgress(closeData.value);
	if (res) {
		emit('close', res)
	}
	loading.value = false;
}
</script>

<template>
	<v-card>
		<LogicEntryCategory
			:id="item.categoryId"
			#default="{
				isPhotoRequired
			}"
		>
			<v-card-title class="text-body-2 bg-indigo">
				<span>{{
						stateView === 'preview' ? 'ត្រួតពិនិត្យមុនបិទបញ្ជី!' : stateView === 'form' ? 'ពត៏មានបិទ!' : ''
					}}</span> {{ item.entryNumber }}
			</v-card-title>
			<v-card-text
				class=" overflow-y-auto"
				:class="stateView === 'preview' ? 'pa-1': 'pa-2'"
			>
				<PrintEntry
					v-if="stateView==='preview'"
					:hide-footer="true"
					:item="item"
				/>
				<template v-if="stateView==='form'">
					<v-alert
						class="text-body-2"
						variant="tonal"
						color="error"
						border="start"
						density="compact"
						:text="$t('photoRequired')"
						v-if="isPhotoRequired && photoList.length === 0"
					/>
					<v-sheet height="5"/>
					<UtilUploadMulti
						:width="400"
						:no-select="true"
						@update:uploaded="onUploaded"
						@update:remove="onRemovePhoto"
					/>
					<v-sheet height="20"/>
					<v-textarea
						variant="outlined"
						:label="$t('note')"
						rows="2"
						v-model="closeData.note"
					/>
				</template>
			</v-card-text>
			<v-divider/>
			<v-card-actions>
				<UtilBtnClose @close="emit('close', null)"/>
				<v-spacer/>
				<div v-if="item.isStatement">
					<v-alert
						density="compact"
						color="error"
						variant="tonal"
					>
						<v-icon
							size="small"
							icon="mdi-lock-reset"
						/>
						<span class="text-body-2 px-2">ជាប់នៅបញ្ជីកម្ទេចមិនអាចបិទបានទេ</span>
					</v-alert>
				</div>
				<UtilBtnSubmit
					v-if="stateView==='preview'"
					color="indigo"
					append-icon="mdi-form-select"
					text="បញ្ចប់ពត៏មាន"
					:disabled="item.isStatement"
					@submit="stateView='form'"
				/>
				<UtilBtnSubmit
					v-if="stateView==='form'"
					:disabled="isPhotoRequired && photoList.length === 0 "
					color="success"
					append-icon="mdi-check-decagram-outline"
					:text="$t('closeEntry')"
					:loading
					@submit="onSubmitClose"
				/>
			</v-card-actions>
		</LogicEntryCategory>
	</v-card>
</template>

<style scoped>

</style>