<script
	setup
	lang="ts"
>

import {EntryFastDialog} from "#components";

definePageMeta({
	layout: false,
})

const {back, push} = useRouter()

const loading = ref(false);
const filter = ref({
	sortBy: "updated_at",
	orderDir: "desc"
});
const currentPage = ref(1);
const itemsPerPage = ref(15);
const items = ref<any[]>([])
const summaryServer = ref();
const paginationServer = ref();

const fetchData = async (reset?: boolean) => {
	if (reset) {
		currentPage.value = 1
	}
	loading.value = true;
	try {
		const {records, summary, pagination} = await useJewelry().listJewelryEntryStep({
			...filter.value,
			limit: itemsPerPage.value,
			page: currentPage.value
		});
		if (records) items.value = records;
		if (summary) summaryServer.value = summary;
		if (pagination) paginationServer.value = pagination;
	} catch (e) {
		console.error(e)
	} finally {
		loading.value = false;
	}
}
const updateFilter = (event: any) => {
	Object.keys(event).forEach(key => {
		filter.value[key] = event[key];
	})
	if (!loading.value) fetchData(true);
}
const selectedCategory = ref(null)


const dialog = ref(false);
const componentDynamic = shallowRef();
const eventAndProp = shallowRef({
	prop: {},
	event: {}
})

const onPickItem = (item: any) => {
	componentDynamic.value = EntryFastDialog;
	eventAndProp.value = {
		prop: {
			objRef: {
				categoryId: selectedCategory.value,
				jewelry: {...item}
			}
		},
		event: {
			close: (event: any) => {
				if (event) {
					selectedCategory.value = null;
					fetchData(false)
				}
				dialog.value = false;
			}
		}
	}
	if (item && selectedCategory.value) dialog.value = true;
}


onMounted(() => {
	fetchData();
	useEntryCategory().list();
	useStaff().positionList(true)
})
</script>

<template>
	<v-card>
		<v-toolbar
			density="compact"
			elevation="1"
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
			<v-toolbar-title class="text-body-1 font-weight-bold">
				{{ $t('fastEntry') }}
				<v-icon color="purple">mdi-flash</v-icon>
			</v-toolbar-title>
			<v-spacer></v-spacer>
			<v-toolbar-items>
				<div class="d-flex flex-row align-center ga-2">
					<div>
						<v-alert
							v-if="!selectedCategory"
							color="error"
							density="compact"
							variant="tonal"
							icon="mdi-warning"
						>
							<template #prepend>
								<div class="text-body-2 font-weight-bold">ជ្រើសប្រភេទបញ្ជីាជាង</div>
							</template>
							<template #append>
								<v-icon icon="mdi-information"/>
							</template>
						</v-alert>
					</div>
					<v-sheet
						width="300"
						class="bg-transparent"
					>
						<LogicEntryCategory
							:is-fast="true"
							#="{categories}"
						>
							<v-select
								chips
								item-value="id"
								hide-details
								variant="solo-filled"
								:items="categories"
								v-model="selectedCategory"
							>
								<template #chip="{item}">
									<v-chip
										variant="flat"
										:color="item.raw.color"
										:text="item.raw.title"
										:append-icon="item.raw.icon"
									></v-chip>
								</template>
								<template #item="{item, props}">
									<v-list-item v-bind="props">
										<template #append>
											<v-avatar
												variant="tonal"
												:color="item.raw.color"
												:icon="item.raw.icon"
											></v-avatar>
										</template>
										<template #title>
											<span class="text-body-2">{{ item.raw.title }}</span>
										</template>
										<template #subtitle>
											<span>{{ item.raw.description }}</span>
										</template>
									</v-list-item>
								</template>
							</v-select>
						</LogicEntryCategory>
					</v-sheet>
				</div>
			
			</v-toolbar-items>
		</v-toolbar>
		<div>
			<JewelryStepEntryFilter
				is-fast
				:is-grid="false"
				@updated:filter="updateFilter"
			/>
		</div>
		<v-divider/>
		<JewelryStepEntryTable
			v-model:loading="loading"
			:height="165"
			:cart-items="[]"
			:additional-valid="!(selectedCategory)"
			:items
			@pick="onPickItem"
		/>
		<v-divider/>
		<div>
			<UtilTablePagination
				deep
				:loading
				:pagination="paginationServer"
				v-model:current-page="currentPage"
				v-model:items-per-page="itemsPerPage"
				@updated="fetchData"
			/>
		</div>
	</v-card>
	<!--	<v-dialog-->
	<!--		persistent-->
	<!--		width="auto"-->
	<!--		v-model="pickDialog"-->
	<!--		no-click-animation-->
	<!--	>-->
	<!--		<LogicEntryCategory-->
	<!--			:id="entryFormData.categoryId"-->
	<!--			#="{isWeightShellUpdate, isPhotoRequired, color, icon, title }"-->
	<!--		>-->
	<!--			<v-form v-model="form">-->
	<!--				<v-card>-->
	<!--					<v-card-title-->
	<!--						:class="['text-body-2  d-flex flex-row align-center ga-3', `bg-${color}-darken-1`]"-->
	<!--					>-->
	<!--						<div class="d-flex flex-row">-->
	<!--							<div>បញ្ជីរហ័ស</div>-->
	<!--							<div>{{ title }}</div>-->
	<!--							<v-icon :icon/>-->
	<!--						</div>-->
	<!--						<div>រហ័សសម្រាប់៖</div>-->
	<!--						<v-spacer/>-->
	<!--						<v-chip-->
	<!--							density="compact"-->
	<!--							variant="flat"-->
	<!--						>{{ pickingItem?.infoItem?.code }}-->
	<!--						</v-chip>-->
	<!--					</v-card-title>-->
	<!--					<v-divider/>-->
	<!--					<v-card-text-->
	<!--						class="pa-3 d-flex flex-row text-body-2"-->
	<!--						v-if="entryFormData.categoryId"-->
	<!--					>-->
	<!--						<div>-->
	<!--							<HelpJsonObj :obj="pickingItem.infoItem"></HelpJsonObj>-->
	<!--							&lt;!&ndash;							<JewelryRecord&ndash;&gt;-->
	<!--							&lt;!&ndash;								:jewelry-id="pickingItem.infoItem.id"&ndash;&gt;-->
	<!--							&lt;!&ndash;							/>&ndash;&gt;-->
	<!--						</div>-->
	<!--						<div class="pa-2">-->
	<!--							<div class="d-flex  ga-2 ">-->
	<!--								<v-sheet-->
	<!--									width="200"-->
	<!--									class="d-block"-->
	<!--								>-->
	<!--									<v-text-field-->
	<!--										style="width: 100%"-->
	<!--										variant="filled"-->
	<!--										:label="$t('weightJeweller')"-->
	<!--										class="font-weight-bold text-body-1"-->
	<!--										readonly-->
	<!--										:model-value="pickingItem.weightInit"-->
	<!--									></v-text-field>-->
	<!--									<v-textarea-->
	<!--										v-model="entryFormData.remark"-->
	<!--										:label="$t('remark')"-->
	<!--										rows="2"-->
	<!--										density="comfortable"-->
	<!--										variant="outlined"-->
	<!--										hide-details-->
	<!--									/>-->
	<!--								</v-sheet>-->
	<!--								<UtilImage-->
	<!--									:dialog="true"-->
	<!--									:src="pickingItem?.infoItem?.avatarUrl"-->
	<!--									:width="200"-->
	<!--									:height="150"-->
	<!--								/>-->
	<!--							</div>-->
	<!--							<v-sheet-->
	<!--								class="d-flex flex-row  ga-2"-->
	<!--							>-->
	<!--								<v-responsive-->
	<!--									width="120"-->
	<!--									class="pt-5"-->
	<!--								>-->
	<!--									<v-text-field-->
	<!--										:label="$t('weightReturnFromJeweller')"-->
	<!--										class="font-weight-bold"-->
	<!--										reverse-->
	<!--										variant="outlined"-->
	<!--										type="number"-->
	<!--										hide-spin-buttons-->
	<!--										@focusin="$event.target.select()"-->
	<!--										:rules="weightRules"-->
	<!--										v-model="pickingItem.weightUpdate"-->
	<!--										@update:model-value="onWeightUpdateChange($event, isWeightShellUpdate)"-->
	<!--									>-->
	<!--									</v-text-field>-->
	<!--								</v-responsive>-->
	<!--								<v-responsive-->
	<!--									width="120"-->
	<!--									class="pt-5"-->
	<!--								>-->
	<!--									<v-text-field-->
	<!--										:label="$t('netWeight')"-->
	<!--										class="font-weight-bold"-->
	<!--										reverse-->
	<!--										variant="outlined"-->
	<!--										type="number"-->
	<!--										hide-spin-buttons-->
	<!--										@focusin="$event.target.select()"-->
	<!--										:rules="weightRules"-->
	<!--										v-model="pickingItem.weightShellUpdate"-->
	<!--									>-->
	<!--									</v-text-field>-->
	<!--								</v-responsive>-->
	<!--							-->
	<!--							</v-sheet>-->
	<!--							-->
	<!--							<div class="my-2">-->
	<!--								<UtilPickStaff-->
	<!--									class="mb-3 "-->
	<!--									variant="multi"-->
	<!--									:label="$t('jewellerPicked')"-->
	<!--									@clear="entryFormData.jewellerIds = null"-->
	<!--									@selected="entryFormData.jewellerIds = $event"-->
	<!--								>-->
	<!--									&lt;!&ndash;                    @selected="updateSelectJewellers"&ndash;&gt;-->
	<!--									&lt;!&ndash;                    <template #info="{item}">&ndash;&gt;-->
	<!--									&lt;!&ndash;                        <div v-if="mapCountEntry[item.id]>0">&ndash;&gt;-->
	<!--									&lt;!&ndash;                            <v-icon>mdi-note-alert</v-icon>&ndash;&gt;-->
	<!--									&lt;!&ndash;                            <span class="font-weight-bold"> x {{ mapCountEntry[item.id] }}</span>&ndash;&gt;-->
	<!--									&lt;!&ndash;                        </div>&ndash;&gt;-->
	<!--									&lt;!&ndash;                    </template>&ndash;&gt;-->
	<!--								</UtilPickStaff>-->
	<!--							</div>-->
	<!--							<v-divider></v-divider>-->
	<!--							<v-alert-->
	<!--								icon="mdi-image-area-close"-->
	<!--								v-if="isPhotoRequired"-->
	<!--								class="my-4"-->
	<!--								density="comfortable"-->
	<!--								border="end"-->
	<!--								variant="tonal"-->
	<!--								color="error"-->
	<!--								text="ទាមទាររូបភាព!"-->
	<!--							/>-->
	<!--							<UtilUploadMulti-->
	<!--								:no-select="true"-->
	<!--								@update:uploaded="entryFormData.photos.push($event)"-->
	<!--								@update:remove="(arg) => {-->
	<!--                                entryFormData.photos.splice(entryFormData.photos.indexOf(arg), 1)-->
	<!--                         }"-->
	<!--							/>-->
	<!--						</div>-->
	<!--					</v-card-text>-->
	<!--					<v-divider/>-->
	<!--					<v-card-actions>-->
	<!--						<UtilBtnClose-->
	<!--							@close="pickDialog= false"-->
	<!--						/>-->
	<!--						<v-spacer></v-spacer>-->
	<!--						<UtilBtnSubmit-->
	<!--							:disabled="!form ||  (isPhotoRequired && entryFormData.photos.length === 0) || !pickingItem.weightUpdate"-->
	<!--							:loading-->
	<!--							@submit="onSubmit"-->
	<!--						/>-->
	<!--					</v-card-actions>-->
	<!--				</v-card>-->
	<!--			</v-form>-->
	<!--		</LogicEntryCategory>-->
	<!--	</v-dialog>-->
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