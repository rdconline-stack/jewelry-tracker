<script
	setup
	lang="ts"
>
import {categoryIcon} from "~/types/util";

withDefaults(defineProps<{ title?: string }>(), {
	title: $t('select') + ' ' + $t('type')
});
const emit = defineEmits<{
	(e: 'close', res: null | any): void
}>();


const categoriesState = useState<any[]>('jewelryCategories');
const categories = computed(() => {
	let filtered = categoriesState.value
	filtered = filtered.sort((a, b) => a.parentId - b.parentId)
	return filtered;
});

const parentCategories = computed(() => categories.value.filter(cat => !cat.parentId));

const selectCategory = ref(null);
const categoryIconMap = ref<any>({});
const search = ref();
const parentId = ref();
const filteredCategories = computed(() => {
	let c = categories.value;
	if (search.value) {
		c = c.filter((item: any) => item.title.toLowerCase().includes(search.value.toLowerCase()));
	}
	if (parentId.value) {
		c = c.filter((item: any) => item.parentId === parentId.value);
	}
	return c;
})
const updatedSelect = (event: any) => {
	selectCategory.value = event[0];
}
onBeforeMount(() => {
	categoryIcon.forEach(item => {
		categoryIconMap.value[item.value] = item.icon;
	});
})
</script>

<template>
	<UtilDialogCard
		icon="arrow-right-circle"
		@close="emit('close', null)"
		:title
	>
		<div class="pa-1 pb-0">
			<v-text-field
				hide-details
				placeholder="កូដ,..."
				v-model="search"
				@update:model-value="()=> {
					parentId = null
				}"
			/>
		</div>
		<v-sheet
			max-width="550"
			class="pa-1"
		>
			<v-chip-group
				selected-class="font-weight-bold pa-3"
				column
				v-model="parentId"
				@update:model-value="()=> {
					search = null
				}"
			>
				<v-chip
					variant="flat"
					size="small"
					color="warning"
					v-for="parent in parentCategories"
					:value="parent.id"
					:append-icon="categoryIconMap[parent.code]"
				>
					{{ parent.description }}
				</v-chip>
			</v-chip-group>
		</v-sheet>
		<v-divider/>
		<v-list
			min-width="400"
			:height="500"
			class="pa-0 ma-0 text-body-2 overflow-y-auto"
			v-model="selectCategory"
			color="indigo"
			mandatory
			select-strategy="single-independent"
			@update:selected="updatedSelect"
		>
			<template v-if="filteredCategories.length > 0">
				<v-list-item
					class="border-b py-4"
					v-for="item in filteredCategories"
					:key="item.id"
					:value="item"
				>
					<template #prepend>
						<b>{{ item.code }}</b>-{{ item.description }}
					</template>
					<template #append>
						<v-icon
							size="35"
							:icon=" categoryIconMap[item.code]|| ''"
						></v-icon>
					</template>
				</v-list-item>
			</template>
			<template v-else>
				<UtilEmpty/>
			</template>
		</v-list>
		
		<template #submit>
			<v-btn
				variant="flat"
				:disabled="!selectCategory"
				:text="$t('select')"
				@click="emit('close', selectCategory)"
			></v-btn>
		</template>
	</UtilDialogCard>
</template>

<style scoped>

</style>