<script
	setup
	lang="ts"
>

const prop = defineProps({
	minWidth: {
		type: Number,
		default: 150
	},
	hideDetails: {
		type: Boolean,
		default: false
	}
});
const grades = useState<any[]>('jewelryGrades', () => {
	return []
});
const gradeModel = defineModel({
	default: null,
})

</script>

<template>
	<!--	if not data use useJewelry().listGrade(true) as startup page-->
	<v-select
		:minWidth
		:label="$t('grade')"
		:items="grades"
		:hide-details="hideDetails"
		item-title="code"
		item.value="code"
		chips
		v-model="gradeModel"
		clearable
		menu-icon=""
		hide-selected
		append-inner-icon="mdi-star-box-multiple"
	>
		<template #selection="{item}">
			{{ item.title }}
		</template>
		<template #item="{props, item}">
			<v-list-item v-bind="props">
				<template #subtitle>
					<span class="text-caption">{{ item.raw.description }}</span>
				</template>
			</v-list-item>
		</template>
	</v-select>
</template>

<style scoped>

</style>