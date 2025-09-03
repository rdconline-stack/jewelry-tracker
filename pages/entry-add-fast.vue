<script
	setup
	lang="ts"
>

definePageMeta({
	layout: false,
})

const {back, push} = useRouter()


const loading = ref(false);
const filter = ref({});
const currentPage = ref(1);
const itemsPerPage = ref(15);
const items = ref<any[]>([])
const summaryServer = ref();
const paginationServer = ref();

const fetchData = async () => {
	loading.value = true;
	try {
		const {records, summary, pagination} = await useJewelry().listJewelryEntryStep({
			...filter.value,
			limit: itemsPerPage.value,
			page: currentPage.value
		});
		if (records) items.value = records;
		if (summary) summaryServer.value = summary;
		if (pagination) paginationServer.value = summary;
	} catch (e) {
		console.error(e)
	} finally {
		loading.value = false;
	}
}

const availableRef = ref();
const entryDetails = ref<any[]>([]);
const entryFormData = ref<any>({
	photos: [],
	details: [],
	materialCode: null,
	netLevel: null,
	categoryId: null,
	jewellerIds: null,
	remark: null,
	description: ''
});


const pickDialog = ref(false);
const dialog = ref(false);
const entryObj = ref<any>({})
const componentDynamic = shallowRef();
const eventAndProp = shallowRef({
	prop: {},
	event: {}
})


const pickingItem = ref<any>({
	infoItem: {},
	id: null,
	weightInit: null,
	weightSpare: 0,
	weightJeweller: null,
	weightUpdate: null,
	weightShellUpdate: null,
	note: null
});
const onPickItem = (item: any) => {
	pickingItem.value.infoItem = item;
	pickingItem.value.jewelryId = item.id;
	pickingItem.value.weightSpare = 0;
	pickingItem.value.weightInit = item.updatedWeight;
	pickingItem.value.weightJeweller = pickingItem.value.updatedWeight;
	pickingItem.value.weightUpdate = item.updatedWeight;
	pickingItem.value.weightShellUpdate = item.updatedWeight;
	entryFormData.value.materialCode = pickingItem.value.materialCode;
	entryFormData.value.netLevel = pickingItem.value.netLevel;
	entryDetails.value.push(pickingItem.value);
	pickDialog.value = true;
}

const form = ref<boolean>();
const weightRules = [
	(value: number) => !!value || 'ត្រូវការបញ្ចូលទម្ងន់!⚠',
	(value: number) => value >= 0 || `ទម្ងន់មិនអាចតូចជាង ០ ⚠`
];


const onWeightUpdateChange = (weightUpdate: number, isWeightShellUpdate: boolean) => {
	if (isWeightShellUpdate) {
		pickingItem.value.weightShellUpdate = weightUpdate;
	}
};

const onSubmit = async () => {
	loading.value = true;
	const submitData = {
		categoryId: entryFormData.value.categoryId,
		jewellerIds: entryFormData.value.jewellerIds,
		photoUrls: entryFormData.value.photos.map((ph: any) => ph).join(';'),
		materialCode: entryFormData.value.materialCode,
		netLevel: entryFormData.value.netLevel,
		description: entryFormData.value.description,
		autoClose: true,
		details: [
			{
				jewelryId: pickingItem.value.jewelryId,
				weightInit: pickingItem.value.weightInit,
				weightJeweller: pickingItem.value.weightJeweller,
				weightSpare: pickingItem.value.weightSpare,
				weightUpdate: pickingItem.value.weightUpdate,
				weightShellUpdate: pickingItem.value.weightShellUpdate,
				note: pickingItem.value.note,
				photoUrl: pickingItem.value.photoUrl
			}
		]
	};
	const res = await useEntry().add(submitData);
	if (res) {
		entryFormData.value.categoryId = null
		pickDialog.value = false;
		availableRef.value.onFetchData({});
		entryObj.value = await useEntry().findById({entryId: res.id});
		if (entryObj.value) {
			// viewPrint();
		}
	}
	loading.value = false
}


onMounted(() => {
	fetchData();
	useEntryCategory().list();
})
onUpdated(() => {
	useStaff().list()
})
</script>

<template>
	<v-card>
		<v-toolbar
			density="compact"
			elevation="5"
		>
			<v-btn
				rounded
				variant="tonal"
				color="primary"
				prepend-icon="mdi-arrow-left-circle"
				class="font-weight-bold"
				:text="$t('back')"
				@click="back"
			>
			</v-btn>
			<v-toolbar-title class="text-body-2 font-weight-bold">
				{{ $t('fastEntry') }}
				<v-icon color="purple">mdi-flash</v-icon>
			</v-toolbar-title>
			<v-spacer></v-spacer>
			<v-toolbar-items>
				<v-sheet
					width="400"
					class="bg-transparent"
				>
					<LogicEntryCategory
						:is-fast="true"
						#="{categories}"
					>
						<v-select
							variant="filled"
							density="comfortable"
							:items="categories"
							item-value="id"
							v-model="entryFormData.categoryId"
							hide-details
						>
							<template #prepend>
								{{ $t('entryCategory') }}
							</template>
							<template #selection="{item}">
								<v-icon :color="item.raw.color">{{ item.raw.icon }}</v-icon>
								<span>&nbsp;{{ item.raw.title }}</span>
							</template>
							<template #item="{item, props}">
								<v-list-item v-bind="props">
									<template #prepend>
										<v-icon :color="item.raw.color">{{ item.raw.icon }}</v-icon>
									</template>
									<template #title>
										{{ item.raw.title }}
									</template>
								</v-list-item>
							</template>
						</v-select>
					</LogicEntryCategory>
				</v-sheet>
			
			</v-toolbar-items>
		</v-toolbar>
		<JewelryStepEntryTable :items="[]"/>
	</v-card>
	<v-dialog
		persistent
		width="auto"
		v-model="pickDialog"
		no-click-animation
	>
		<LogicEntryCategory
			:id="entryFormData.categoryId"
			#="{isWeightShellUpdate, isPhotoRequired, color, icon, title }"
		>
			<v-form v-model="form">
				<v-card>
					<v-card-title
						:class="['text-body-2  d-flex flex-row align-center ga-3', `bg-${color}-darken-1`]"
					>
						<div class="d-flex flex-row">
							<div>បញ្ជីរហ័ស</div>
							<div>{{ title }}</div>
							<v-icon :icon/>
						</div>
						<div>រហ័សសម្រាប់៖</div>
						<v-spacer/>
						<v-chip
							density="compact"
							variant="flat"
						>{{ pickingItem?.infoItem?.code }}
						</v-chip>
					</v-card-title>
					<v-divider/>
					<v-card-text
						class="pa-3 d-flex flex-row text-body-2"
						v-if="entryFormData.categoryId"
					>
						<div>
							<HelpJsonObj :obj="pickingItem.infoItem"></HelpJsonObj>
							<!--							<JewelryRecord-->
							<!--								:jewelry-id="pickingItem.infoItem.id"-->
							<!--							/>-->
						</div>
						<div class="pa-2">
							<div class="d-flex  ga-2 ">
								<v-sheet
									width="200"
									class="d-block"
								>
									<v-text-field
										style="width: 100%"
										variant="filled"
										:label="$t('weightJeweller')"
										class="font-weight-bold text-body-1"
										readonly
										:model-value="pickingItem.weightInit"
									></v-text-field>
									<v-textarea
										v-model="entryFormData.remark"
										:label="$t('remark')"
										rows="2"
										density="comfortable"
										variant="outlined"
										hide-details
									/>
								</v-sheet>
								<UtilImage
									:dialog="true"
									:src="pickingItem?.infoItem?.avatarUrl"
									:width="200"
									:height="150"
								/>
							</div>
							<v-sheet
								class="d-flex flex-row  ga-2"
							>
								<v-responsive
									width="120"
									class="pt-5"
								>
									<v-text-field
										:label="$t('weightReturnFromJeweller')"
										class="font-weight-bold"
										reverse
										variant="outlined"
										type="number"
										hide-spin-buttons
										@focusin="$event.target.select()"
										:rules="weightRules"
										v-model="pickingItem.weightUpdate"
										@update:model-value="onWeightUpdateChange($event, isWeightShellUpdate)"
									>
									</v-text-field>
								</v-responsive>
								<v-responsive
									width="120"
									class="pt-5"
								>
									<v-text-field
										:label="$t('netWeight')"
										class="font-weight-bold"
										reverse
										variant="outlined"
										type="number"
										hide-spin-buttons
										@focusin="$event.target.select()"
										:rules="weightRules"
										v-model="pickingItem.weightShellUpdate"
									>
									</v-text-field>
								</v-responsive>
							
							</v-sheet>
							
							<div class="my-2">
								<UtilPickStaff
									class="mb-3 "
									variant="multi"
									:label="$t('jewellerPicked')"
									@clear="entryFormData.jewellerIds = null"
									@selected="entryFormData.jewellerIds = $event"
								>
									<!--                    @selected="updateSelectJewellers"-->
									<!--                    <template #info="{item}">-->
									<!--                        <div v-if="mapCountEntry[item.id]>0">-->
									<!--                            <v-icon>mdi-note-alert</v-icon>-->
									<!--                            <span class="font-weight-bold"> x {{ mapCountEntry[item.id] }}</span>-->
									<!--                        </div>-->
									<!--                    </template>-->
								</UtilPickStaff>
							</div>
							<v-divider></v-divider>
							<v-alert
								icon="mdi-image-area-close"
								v-if="isPhotoRequired"
								class="my-4"
								density="comfortable"
								border="end"
								variant="tonal"
								color="error"
								text="ទាមទាររូបភាព!"
							/>
							<UtilUploadMulti
								:no-select="true"
								@update:uploaded="entryFormData.photos.push($event)"
								@update:remove="(arg) => {
                                entryFormData.photos.splice(entryFormData.photos.indexOf(arg), 1)
                         }"
							/>
						</div>
					</v-card-text>
					<v-divider/>
					<v-card-actions>
						<UtilBtnClose
							@close="pickDialog= false"
						/>
						<v-spacer></v-spacer>
						<UtilBtnSubmit
							:disabled="!form ||  (isPhotoRequired && entryFormData.photos.length === 0) || !pickingItem.weightUpdate"
							:loading
							@submit="onSubmit"
						/>
					</v-card-actions>
				</v-card>
			</v-form>
		</LogicEntryCategory>
	</v-dialog>
	<v-dialog
		v-model="dialog"
		width="auto"
		persistent
	>
		<component
			:is="componentDynamic"
			v-bind="eventAndProp.prop"
			v-on="eventAndProp.event"
		/>
	</v-dialog>
</template>


<style scoped>

</style>