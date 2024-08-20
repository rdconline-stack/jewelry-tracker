<script
	setup
	lang="ts"
>
import {useToNumber} from "@vueuse/core";

const id = computed(() => useToNumber(<string>useRoute().params.id).value);
const {back} = useRouter();
const detailById = await useEntry().findById({entryId: id.value});
const itemById = await useEntry().detail({entryId: id.value});
onMounted(() => {
	useStone().listShape();
})
</script>

<template>
	<v-toolbar
		density="compact"
	>
		<template #prepend>
			<v-btn
				rounded
				variant="tonal"
				class="font-weight-bold"
				prepend-icon="mdi-arrow-left-circle"
				:text="$t('back')"
				@click="back"
			></v-btn>
		</template>
		<template #default>
			<LogicEntryCategory
				:id="detailById.categoryId"
				#default="{title, icon, color}"
			>
				<v-chip
					class="font-weight-bold"
					:color="color"
					variant="flat"
					label
					:append-icon="icon"
				>{{ title }}
				</v-chip>
			</LogicEntryCategory>
			<div class="font-weight-bold text-body-2 pl-4">{{ detailById.entryNumber }}</div>
		</template>
		<template #append>
			<v-btn-group
				border
				divided
				density="compact"
			>
				<v-btn
					color="error"
					class="font-weight-bold"
					variant="tonal"
					append-icon="mdi-arrow-down"
					:text="$t('accept')"
				></v-btn>
				<v-btn
					color="indigo"
					class="font-weight-bold"
					variant="flat"
					append-icon="mdi-arrow-up"
					:text="$t('add')"
				></v-btn>
			</v-btn-group>
		</template>
	</v-toolbar>
	<div class="d-flex flex-row">
		<v-sheet
			width="1000"
			border
			class="border-e"
		>
			<EntryGem
				:items="itemById"
			/>
		</v-sheet>
		<div class="flex-fill">
			<EntryGemMovement
			/>
		</div>
	</div>
</template>

<style scoped>

</style>