<script
	setup
	lang="ts"
>

const prop = defineProps<{
	item?: any | null
	title: string;
	icon: string;
}>();
const emit = defineEmits<{
	(e: 'close', item: any | null): void
}>()

const searchParent = ref()

const form = ref();
const submitData = ref<any>({
	id: null,
	code: null,
	title: null,
	parentId: null,
	description: null,
	isStrictStonePhoto: false,
	isStrictAssemblyPhoto: false,
});
const selectedParent = ref<any[]>([])
const loading = ref(false);


const onSubmit = async () => {
	loading.value = true;
	if (selectedParent.value && selectedParent.value.length > 0) {
		submitData.value.parentId = selectedParent.value[0].id;
	} else {
		submitData.value.parentId = null
	}
	const res = await useJewelry().upsertCategory(submitData.value)
	if (res) {
		emit('close', res)
	}
	loading.value = false;
};
const categories = useState<any[]>('jewelryCategories');
const validateCode = computed(() => {
	if (!prop.item) {
		if (submitData.value.code) {
			return categories.value.find(item => item.code == submitData.value.code.toUpperCase());
		}
		
	} else {
		return false
	}
	return false
})

const parentCategories = computed<any>(() => {
	let parents: any[] = []
	if (categories.value && categories.value.length > 0) {
		parents = categories.value.filter((item: any) => item.parentId == null)
		if (prop.item) {
			parents = parents.filter((item: any) => item.id != prop.item.id)
		}
	}
	if (searchParent.value) {
		parents = parents.filter((item: any) => item.title.includes(searchParent.value.toUpperCase()))
	}
	return parents
});

const parentCode = computed(() => {
	if (selectedParent.value && selectedParent.value.length > 0) {
		return selectedParent.value[0].code;
	}
	return ''
})
const onClearParent = () => {
	selectedParent.value = [];
}
onMounted(() => {
	if (prop.item) {
		
		if (prop.item.parentId) {
			selectedParent.value[0] = parentCategories.value.find((p: any) => p.id === prop.item.parentId);
		} else {
			selectedParent.value = [];
		}
		submitData.value.parentId = prop.item.parentId;
		submitData.value.id = prop.item.id;
		submitData.value.code = prop.item.code;
		submitData.value.title = prop.item.title;
		submitData.value.description = prop.item.description;
		submitData.value.isStrictAssemblyPhoto = prop.item.isStrictAssemblyPhoto;
		submitData.value.isStrictStonePhoto = prop.item.isStrictStonePhoto;
	}
})
</script>

<template>
	<UtilDialogCard
		:title
		:icon
		@close="emit('close', null)"
	>
		<template #default>
			<v-form v-model="form">
				<div class="d-flex flex-row">
					<v-sheet
						width="300"
						class="pa-2"
					>
						<div class="text-center pb-3 text-body-2 font-weight-bold text-orange-accent-4">{{
								$t('pick') + $t('mainCategory')
							}}
						</div>
						<v-text-field
							:label="$t('search')"
							append-inner-icon="mdi-magnify"
							hide-details
							v-model="searchParent"
						/>
						<v-list
							v-if="parentCategories.length > 0"
							color="pink"
							rounded
							border
							mandatory
							height="500"
							key="id"
							class="ma-0 mt-2 pa-0 overflow-y-auto"
							return-object
							select-strategy="single-independent"
							v-model:selected="selectedParent"
						>
							<v-list-item
								v-for="item in parentCategories"
								:key="item.id"
								:title="item.title"
								:value="item"
							></v-list-item>
						</v-list>
						<v-list
							v-else
							rounded
							border
							class="mt-2"
							height="500"
						>
							<UtilEmpty :text="$t('notFound')"/>
						</v-list>
					</v-sheet>
					<v-divider
						vertical
						class="mx-1"
					/>
					<div class="pa-2 d-flex flex-column justify-start ga-1">
						<div class="d-flex flex-row ga-2">
							<v-sheet>
								<v-text-field
									:label="$t('mainCategory')"
									readonly
									width="120"
									color="pink"
									class="text-indigo font-weight-bold"
									clearable
									@click:clear="onClearParent"
									:model-value="parentCode"
								/>
							</v-sheet>
							<v-text-field
								width="200"
								:label="$t('code')"
								:rules="[(v:any) => !!v || 'Required fields']"
								v-model="submitData.code"
							>
								<template #details>
									<v-sheet
										height="30"
										class="text-caption text-error"
										v-if="validateCode"
									>លេខកូដនេះត្រូវបានប្រើប្រាស់រួច!
									</v-sheet>
									<v-sheet
										v-else
										height="30"
									></v-sheet>
								</template>
							</v-text-field>
						</div>
						<div>
							<v-text-field
								:label="$t('title')"
								v-model="submitData.title"
								:rules="[(v:any) => !!v || 'Required fields']"
							></v-text-field>
						</div>
						<div>
							<v-textarea
								v-model="submitData.description"
								rows="2"
								:label="$t('description')"
								:rules="[(v:any) => !!v || 'Required fields']"
							/>
						</div>
						<div>
							<v-row
								dense
								no-gutters
								align="center"
								justify="space-between"
								class="text-body-2"
							>
								<v-col>
									<span>{{ $t('strictAssemblyPhoto') + '📏' }}:</span>
								</v-col>
								<v-col cols="2">
									<v-checkbox
										v-model="submitData.isStrictAssemblyPhoto"
										hide-details
									/>
								</v-col>
							</v-row>
							<v-row
								dense
								no-gutters
								align="center"
								justify="space-between"
								class="text-body-2"
							>
								<v-col>
									<span>{{ $t('strictStonePhoto') + '💎' }}:</span>
								</v-col>
								<v-col cols="2">
									<v-checkbox
										hide-details
										v-model="submitData.isStrictStonePhoto"
									/>
								</v-col>
							</v-row>
						</div>
					</div>
				</div>
			</v-form>
		</template>
		<template #submit>
			<v-btn
				:disabled="loading || !form || validateCode"
				:text="item ? 'update' :'save'"
				color="primary"
				variant="elevated"
				:loading
				@click="onSubmit"
			></v-btn>
		</template>
	</UtilDialogCard>
</template>

<style scoped>

</style>