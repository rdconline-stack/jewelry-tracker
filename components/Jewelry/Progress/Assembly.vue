<script
	setup
	lang="ts"
>
const prop = withDefaults(defineProps<{
	item: any;
	keyId?: string;
}>(), {
	keyId: 'id'
});
const emit = defineEmits<{
	(e: 'close'): void
}>();
const currentId = ref<number>()
const gradeMap = useState<any>('jewelryGradeMap', () => {
	return {}
});
const updateJewelryId = (id: number) => {
	currentId.value = id
};
onMounted(() => {
	currentId.value = prop.item[prop.keyId]
})
</script>

<template>
	<v-card>
		<v-card-title class="text-body-2 font-weight-bold d-flex flex-row align-center">{{
				item.code || item.jewelryCode
			}}
			<v-chip
				v-if="item.grade"
				size="small"
				variant="elevated"
				:color="gradeMap[item.grade]?.color"
			>{{ item.grade }}
			</v-chip>
		</v-card-title>
		<v-divider/>
		<template v-if="item.complements && item.complements.length > 0">
			<v-divider/>
			<div
				class="pa-1 pb-0"
			>
				<v-btn-toggle
					border
					divided
					mandatory
					density="compact"
					@update:model-value="updateJewelryId"
				>
					<v-btn
						color="indigo"
						size="small"
						class="font-weight-bold"
						:value="item.id"
					>{{ item.jewelryCode }}
					</v-btn>
					<v-btn
						color="red"
						v-for="complement in item.complements"
						size="small"
						:value="complement.id"
					>
						{{ complement.code }}
					</v-btn>
				</v-btn-toggle>
			</div>
		</template>
		<v-card-text class="pa-1">
			<EntryUtilDetailHistory
				v-if="currentId"
				:jewelry-id="currentId"
				:height="690"
				:show-entry="true"
				:show-filter="true"
			>
			</EntryUtilDetailHistory>
		</v-card-text>
		<v-card-actions>
			<UtilBtnClose @close="emit('close')"/>
		</v-card-actions>
	</v-card>

</template>

<style scoped>

</style>