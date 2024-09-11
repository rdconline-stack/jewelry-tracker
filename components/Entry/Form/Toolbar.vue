<script
	setup
	lang="ts"
>
import {netLevels} from "~/types/util";

withDefaults(defineProps<{
	title?: string,
	entryNumber?: string,
}>(), {
	title: 'addEntry',
});
const {back} = useRouter()
const materials = useState<any[]>('materials');
const levels: any[] = netLevels;
const entryCategory = inject<any>('entryCategory');
const entryFormData = inject<any>('entryFormData');
</script>
<template>
	<v-toolbar
		density="compact"
		elevation="2"
		:color="entryCategory?.color"
	>
		<v-btn
			rounded
			variant="tonal"
			:text="$t('back')"
			prepend-icon="mdi-arrow-left-circle"
			dark
			@click="back"
		>
		</v-btn>
		<v-toolbar-title class="text-body-1 font-weight-bold">
			{{ `${$t(title)} ${entryCategory?.title}` }}
			<v-icon
				class="mx-2"
				size="small"
				:icon="entryCategory?.icon"
			/>
			<span v-if="entryFormData">{{ entryNumber }}</span>
			<v-spacer/>
		</v-toolbar-title>
		<v-spacer></v-spacer>
		<v-toolbar-items v-if="entryFormData">
			<template v-if="entryCategory?.isMaterialStrict">
				<v-sheet
					width="150"
					class="bg-transparent"
				>
					<v-select
						:items="materials || []"
						:label="$t('material')"
						item-value="code"
						item-title="name"
						v-model="entryFormData.materialCode"
						density="comfortable"
						hide-details
						@update:modelValue="$emit('update:materialCode', {materialCode: $event})"
					/>
				</v-sheet>
				<v-sheet
					width="200"
					class="bg-transparent"
				>
					<v-select
						variant="solo-filled"
						:items="levels"
						:label="$t('netLevel')"
						v-model="entryFormData.netLevel"
						density="comfortable"
						hide-details
					>
						<template #append-inner>
							%
						</template>
						<template #append>
							+/-{{ entryCategory?.strictTolerant }}%
						</template>
					</v-select>
				</v-sheet>
				<v-list-item
					:title="$t('materialStrict')"
				></v-list-item>
			</template>
		</v-toolbar-items>
	</v-toolbar>
</template>


<style scoped>

</style>