<script
	setup
	lang="ts"
>

const prop = defineProps<{
	item: any
}>()
const emit = defineEmits<{
	(e: 'close'): void;
}>();
const photoUploaded = ref<string[]>([])
const editData = ref({
	id: prop.item.id,
	photoUrls: '',
	remark: null
});
const {push} = useRouter()
const loading = ref(false);
const updateUploaded = (event: any[]) => {
	photoUploaded.value = event;
}
const submitEdit = async () => {
	loading.value = true
	editData.value.photoUrls = photoUploaded.value.join(';');
	const res = await useEntry().edit(editData.value);
	if (res) {
		await push({
			name: 'entry-list',
			query: {
				entryNumber: prop.item.entryNumber,
			}
		})
	}
	loading.value = false
	emit('close')
}

</script>

<template>
	<v-card width="400">
		<v-card-title class="d-flex flex-row align-center ga-2 text-body-2 text-info">
			<v-icon icon="mdi-information-variant"/>
			<b>កែប្រែពត៏មានកញ្ចប់</b>
		</v-card-title>
		<v-divider/>
		<v-card-text class="pa-1">
			<UtilUploadMultiple
				:init-urls="item.photoUrls"
				#="{pick, views, remove}"
				@uploaded="updateUploaded"
			>
				<v-btn
					variant="tonal"
					class="py-8 font-weight-bold"
					append-icon="mdi-image-plus-outline"
					block
					@click="pick"
				>{{ $t('uploadMore') }}
				</v-btn>
				<v-list
					class="overflow-y-auto pa-0 ma-0"
					height="400"
				>
					<UtilEmpty
						v-if="views.length === 0"
					/>
					<v-list-item
						class="border-b"
						v-for="(v,i) in views"
						:key="i"
					>
						<v-row
							dense
							no-gutters
							align="center"
						>
							<v-col cols="2">
								{{ i + 1 }}.
							</v-col>
							<v-col align="center">
								<UtilImage
									:border="false"
									:width="105"
									:height="100"
									:src="v"
								/>
							</v-col>
							<v-col
								cols="3"
								align="end"
							>
								<v-btn
									variant="text"
									icon="mdi-close-box"
									@click="remove(i)"
								/>
							</v-col>
						</v-row>
					</v-list-item>
				</v-list>
			</UtilUploadMultiple>
			<v-responsive
				min-width="300"
				class="py-2"
			>
				<v-textarea
					rows="2"
					v-model="editData.remark"
					:label="$t('remark')"
					density="comfortable"
					variant="outlined"
					hide-details
				/>
			</v-responsive>
			<v-divider></v-divider>
			<v-card-actions>
				<UtilBtnClose @close="emit('close')"/>
				<v-spacer/>
				<UtilBtnSubmit
					:loading
					:text="$t('edit')"
					@click="submitEdit"
				/>
			</v-card-actions>
		
		</v-card-text>
	</v-card>
</template>

<style scoped>

</style>