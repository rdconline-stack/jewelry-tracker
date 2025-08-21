<script
	setup
	lang="ts"
>

import {categoryIcon} from "~/types/util";

const prop = withDefaults(defineProps<{
	hideDetail?: boolean
	modeOnly?: boolean
	readOnly?: boolean
}>(), {
	hideDetail: false,
	modeOnly: false,
	readOnly: false,
})

const categoryValue = defineModel({
	type: Array<Number>,
	default: []
});

const dialog = ref(false)
const type = ref<'mode' | 'type' | null>();
const view = ref<string>();

const search = ref();
const parentId = ref();


const categoryIconMap = ref<any>({});
const categoriesState = useState<any[]>('jewelryCategories');

const map = ref()
const categories = computed(() => {
	return [...categoriesState.value].sort((a, b) => a.parentId - b.parentId);
});
const parentCategories = computed(() => categories.value.filter(cat => !cat.parentId));
const filteredCategories = computed(() => {
	let c = categories.value;
	if (search.value) {
		c = c.filter((item: any) => item.title.toLowerCase().includes(search.value.toLowerCase()));
	}
	if (parentId.value) {
		c = c.filter((item: any) => item.parentId === parentId.value || item.id === parentId.value);
	}
	return c;
})
const searchAsParent = () => {
	search.value = null;
	const findByParentId = categoriesState.value
		.filter((cat) => cat.parentId === parentId.value ?? [])
		.flatMap((cat) => cat.id);
	categoryValue.value = findByParentId.concat([parentId.value]);
	dialog.value = false
}
const searchAsChild = (cat: any) => {
	parentId.value = null
	categoryValue.value = [cat.id];
	dialog.value = false
}
const clearance = () => {
	categoryValue.value = [];
}

const viewState = computed(() => {
	if (categoryValue.value.length > 1) {
		type.value = 'type';
		return map.value[parentId.value]?.description;
	} else if (categoryValue.value.length === 1) {
		type.value = 'mode';
		return map.value[categoryValue.value[0]]?.description;
	} else {
		type.value = null;
	}
	return ''
})
watchEffect(() => {
	map.value = {};
	categories.value.forEach(cat => {
		if (cat.id) {
			map.value[cat.id] = cat;
		}
	});
});

onBeforeMount(() => {
	categoryIcon.forEach(item => {
		categoryIconMap.value[item.value] = item.icon;
	});
})
</script>

<template>
	<v-text-field
		:label="$t('type') +'&' +'ម៉ូត'"
		:model-value="viewState"
		:clearable="!readOnly"
		readonly
		:hide-details="hideDetail"
		@click:clear="clearance"
	>
		<template #prepend-inner>
			<b v-if="type">{{ $t(type) }}:</b>
		</template>
		<template #append>
			<v-btn
				@click="readOnly ? undefined : dialog=true"
				variant="tonal"
				icon="mdi-arrow-down-thick"
			/>
		</template>
	</v-text-field>
	<v-dialog
		width="auto"
		:transition="false"
		v-model="dialog"
	>
		<UtilDialogCard
			icon="arrow-right-circle"
			title="ជ្រើសរើសប្រភេទ ឫម៉ូត"
			@close="dialog=false"
		>
			<!--<editor-fold desc="parent">-->
			<v-sheet
				color="teal-lighten-5"
				rounded
				max-width="550"
				class="px-2"
				elevation="8"
			>
				<v-chip-group
					mandatory
					selected-class="font-weight-bold pa-3"
					column
					v-model="parentId"
				>
					<v-chip
						label
						variant="tonal"
						color="accent"
						v-for="parent in parentCategories"
						:value="parent.id"
						:append-icon="categoryIconMap[parent.code]"
					>
						<b>{{ parent.code }}</b>-{{ parent.description }}
					</v-chip>
				</v-chip-group>
			</v-sheet>
			<!--</editor-fold>-->
			<div class="pa-1 pb-0">
				<v-text-field
					hide-details
					placeholder="កូដ, ម៉ូតគ្រឿង"
					v-model="search"
					@update:model-value="()=> {
									parentId = null
					}"
				/>
			</div>
			<v-list
				min-width="400"
				:height="443"
				elevation="2"
				class="pa-0 ma-0 text-body-2 overflow-y-auto mt-2 rounded"
				color="indigo"
			>
				<template v-if="filteredCategories.length > 0">
					<v-list-item
						class="border-b "
						v-for="item in filteredCategories"
						:key="item.id"
						@click="searchAsChild(item)"
					>
						<template #prepend>
							<b class="text-accent">{{ item.code }}</b>-{{ item.description }}
						</template>
						<template #append>
							
							<v-avatar
								color="accent"
								variant="tonal"
								:icon="categoryIconMap[item.code]|| ''"
							/>
						</template>
					</v-list-item>
				</template>
				<template v-else>
					<UtilEmpty/>
				</template>
			</v-list>
			<template #submit>
				<v-btn
					v-if="!modeOnly"
					:disabled="!parentId"
					variant="flat"
					:text="$t('search')"
					@click="searchAsParent"
				></v-btn>
			</template>
		</UtilDialogCard>
	</v-dialog>
</template>

<style scoped>

</style>