<script
	setup
	lang="ts"
>
import {GemStoneUtilShape} from "#components";

const emit = defineEmits<{
	(e: 'update:filter', item: any): void
}>();
const filter = ref({
	shapeId: null,
	grade: null,
	size: null,
	search: null
});

const selectedShape = ref('round')
const dialog = ref(false);
const shapeMap = useState<any>('shapeMap');
const component = shallowRef();
const eventAndProp = shallowRef({
	event: {},
	prop: {}
})


const pickShape = () => {
	component.value = GemStoneUtilShape;
	eventAndProp.value = {
		event: {
			selected: (shape: any) => {
				dialog.value = false;
				filter.value.shapeId = shape.id;
				selectedShape.value = shape.shapeName
				emit('update:filter', filter.value)
			}
		},
		prop: {}
	}
	dialog.value = true
}

</script>

<template>
	<div class="bg-indigo-lighten-5 d-flex flex-row ga-2 px-2 pb-2">
		<v-responsive
			max-width="210"
			class="pt-2"
		>
			<v-btn
				v-if="shapeMap"
				variant="outlined"
				@click="pickShape"
				class="fill-height"
				block
			>
				<UtilImage
					:width="40"
					:height="40"
					:src="shapeMap[selectedShape].avatarUrl"
					:border="false"
				/>
				{{ selectedShape }}
			</v-btn>
		
		</v-responsive>
		<v-responsive
			max-width="170"
			class="pt-2"
		>
			<v-select
				:label="$t('grade')"
				placeholder="code."
				:items="['GIA', 'IGI']"
				hide-details
				prepend-inner-icon="mdi-certificate-outline"
				v-model="filter.grade"
				@update:model-value="emit('update:filter', filter)"
			/>
		</v-responsive>
		<v-responsive
			max-width="220"
			class="pt-2"
		>
			<v-text-field
				:label="$t('search')"
				placeholder="code."
				hide-details
				append-inner-icon="$search"
				v-model="filter.search"
				@keydown.enter="emit('update:filter', filter)"
			/>
		</v-responsive>
	</div>
	<v-dialog
		v-model="dialog"
		persistent
		width="auto"
	>
		<component
			:is="component"
			v-bind="eventAndProp.prop"
			v-on="eventAndProp.event"
		/>
	</v-dialog>
</template>

<style scoped>

</style>