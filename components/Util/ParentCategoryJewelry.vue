<script
	setup
	lang="ts"
>
import {categoryIcon} from "~/types/util";

withDefaults(defineProps<{ title?: string }>(), {
	title: $t('select') + ' ' + $t('type')
});
const emit = defineEmits<{
	(e: 'close', res?: any): void
}>();


const categoriesState = useState<any[]>('jewelryCategories');
const categories = computed(() => {
	let filtered = categoriesState.value
	filtered = filtered.sort((a, b) => a.parentId - b.parentId)
	return filtered;
});

const parentCategories = computed(() => categories.value.filter(cat => !cat.parentId));

const selectCategory = ref<any[]>([]);
const categoryIconMap = ref<any>({});

const onSelected = () => {
	const groupCategory = categories.value.filter(cat => cat.parentId == selectCategory.value[0].id).map(cat => cat.id);
	groupCategory.push(selectCategory.value[0].id);
	emit('close', {
		value: groupCategory,
		text: selectCategory.value[0].title
	})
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
		@close="emit('close')"
		:title
	>
		<v-list
			min-width="400"
			:height="500"
			class="pa-0 ma-0 text-body-2 overflow-y-auto"
			v-model="selectCategory"
			color="indigo"
			mandatory
			select-strategy="single-independent"
			v-model:selected="selectCategory"
		>
			<template v-if="parentCategories.length > 0">
				<v-list-item
					class="border-b py-3"
					v-for="item in parentCategories"
					:key="item.id"
					:value="item"
				>
					<template #prepend>
						<b>{{ item.description }}</b>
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
				@click="onSelected"
			></v-btn>
		</template>
	</UtilDialogCard>
</template>

<style scoped>

</style>