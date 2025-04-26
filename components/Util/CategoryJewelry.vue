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
const categories = useState<any[]>('jewelryCategories');
const selectCategory = ref(null);
const categoryIconMap = ref<any>({});
const search = ref();
const filteredCategories = computed(() => {
	let c = categories.value;
	if (search.value) {
		c = c.filter((item: any) => item.code.toLowerCase().includes(search.value.toLowerCase()));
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
		<div>
			<v-text-field
				hide-details
				placeholder="កូដ,..."
				v-model="search"
			/>
		</div>
		<v-divider class="my-2"/>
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
			<v-list-item
				class="border-b"
				v-for="item in filteredCategories"
				:key="item.id"
				:value="item"
			>
				<template #prepend>
					<b>{{ item.code }}</b>-{{ item.description }}
				</template>
				<template #append>
					<v-icon
						size="30"
						:icon=" categoryIconMap[item.code]|| ''"
					></v-icon>
				</template>
			</v-list-item>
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