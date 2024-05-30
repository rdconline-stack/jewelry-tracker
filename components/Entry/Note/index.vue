<script setup lang="ts">
import {useTimeAgo} from "@vueuse/core";
const props = defineProps<{
	item: any
}>();
const emit = defineEmits(['close'])
const notes = ref<any[]>([]);
const headers = [
	{
		key: 'index',
		title: 'Nº'
	},
	{
		key: 'title',
		title: $t('title'),
		value: 'title'
	},
	{
		key: 'previousValue',
		title: $t('previousValue'),
		value: 'previousValue'
	},
	{
		key: 'currentValue',
		title: $t('currentValue'),
		value: 'currentValue'
	},
	{
		key: 'updatedAt',
		title: $t('updatedAt'),
		value: (item: any) => {
			return useTimeAgo(item.updatedAt)
		}
	},
	{
		key: 'updatedBy',
		title: $t('updatedBy'),
		value: 'createdByProfile',
	},

];
const actionNames = computed(() => {
	if(notes.value && notes.value.length) {
		return Array.from(new Set(notes.value.map((note: any) => note.actionName)));
	}
	return [];
})
const filterAction = ref();
const filterNotes = computed(() => {
	let list = notes.value || [];
	if(filterAction.value) {
		return list.filter((item: any) => item.actionName === filterAction.value);
	}
	return list;
});
onMounted(async () => {
	notes.value = await useEntry().entryNotes({entryId: props.item?.id});
})
</script>

<template>
	<v-card
		width="1100"
	>
		<v-card-title class="text-body-2 d-flex bg-primary-light align-center">
			<span>{{ $t('note') + ' ' + $t('entry') }} <b>{{ item.entryNumber }}</b></span>
			<v-spacer></v-spacer>
			<v-sheet width="300">
				<v-select
					:items="actionNames"
					variant="outlined"
					density="compact"
					hide-details
					:label="$t('actions')"
					clearable
					v-model="filterAction"
				/>
			</v-sheet>
		</v-card-title>
		<v-divider></v-divider>
		<v-card-text class="pa-0">
			<v-data-table
				:headers="headers"
				:items="filterNotes"
				height="500"
				hover
			>
				<template #item.index="{index}">
					{{ index + 1 }}
				</template>

				<template #item.previousValue="{value, index}">
					<div
						v-for="(val, key) in value"
						:key="`kp${key}${index}`"
					>
						<div class="d-flex justify-space-between text-caption">
							<b>{{key.includes('Url') ? $t('photo') : $t(key)}}</b>
							<div >
								<UtilPhotos
									v-if="key.includes('Url')"
									:src="val"
								/>
								<span v-else>
									{{val ? val : 'N/A'}}
								</span>
							</div>
						</div>
						<v-divider></v-divider>
					</div>
				</template>
				<template #item.currentValue="{value, index}">
					<div
						v-for="(val, key) in value"
						:key="`k${key}${index}`"
					>
						<div class="d-flex justify-space-between text-caption">
							<b>{{key.includes('Url') ? $t('photo') : $t(key)}}</b>
							<div >
								<UtilPhotos
									v-if="key.includes('Url')"
									:src="val"
								/>
								<span v-else>
									{{val ? val : 'N/A'}}
								</span>
							</div>
						</div>
						<v-divider></v-divider>
					</div>
				</template>
				<template #item.updatedBy="{value}">
					<UtilUser
						variant="elevated"
						:first-name="value?.firstname || ''"
						:last-name="value?.lastname || ''"
						:avatar-url="value?.coverbackground || ''"
					/>
				</template>

			</v-data-table>
		</v-card-text>
		<v-divider></v-divider>
		<v-card-actions>
			<v-btn
				variant="tonal"
				:text="$t('close')"
				color="error"
				@click="emit('close', null)"
			></v-btn>
			<v-spacer></v-spacer>
		</v-card-actions>
	</v-card>
</template>

<style scoped>

</style>