<script setup lang="ts">
import type {Header} from "~/types/type";

const props = defineProps<{
	item: any,
	notes: any[]
}>();
const emit = defineEmits(['close'])
const headers = ref<Header[]>([
	{
		title: $t('index'),
		key: 'index',
		width: 20,
		sortable: false,
		align: 'center'
	},
	{
		title: $t('title'),
		key: 'title',
		fixed: true,
		sortable: false
	},
	{
		title: $t('currentValue'),
		key: 'currentValue',
		align: 'center',
		value: (item: any) => {
			return {
				current: item.currentValue || {},
				previous: item.previousValue || {}
			}
		},
		sortable: false
	},
	{
		key: 'updatedAt',
		title: '🗓' + $t('updatedAt'),
	},
	{
		key: 'updatedBy',
		title: $t('updatedBy'),
		value: 'updatedByProfile',
		align: 'end'
	},

]);
const filterAction = ref();
const actionNames = computed(() => {
	if (props.notes && props.notes.length) {
		return Array.from(new Set(props.notes.map((note: any) => note.actionName)));
	}
	return [];
})
const filterNotes = computed(() => {
	let list = props.notes || [];
	if (filterAction.value) {
		return list.filter((item: any) => item.actionName === filterAction.value);
	}
	return list;
});
</script>

<template>
	<v-card
		min-width="1100"
	>
		<v-card-title class="text-body-2 py-3 d-flex align-center font-weight-bold ga-2">
			<v-icon
				icon="mdi-transit-connection-variant"
			/>
			<span>{{ $t('note') + ' ' + $t('entry') }} <v-chip>{{ item?.entryNumber }}</v-chip></span>
			<v-spacer></v-spacer>
			<v-sheet width="300">
				<v-select
					:label="$t('label')"
					variant="outlined"
					density="compact"
					chips
					hide-details
					clearable
					:items="actionNames"
					v-model="filterAction"
				/>
			</v-sheet>
		</v-card-title>
		<v-divider></v-divider>
		<v-card-text class="pa-0">
			<v-data-table-virtual
				:headers="headers"
				:items="filterNotes"
				fixed-header
				height="500"
				hover
			>
				<template #no-data>
					<UtilEmpty
						:text="$t('noTransaction')+'!'"
					/>
				</template>
				<template #item.index="{index}">
					{{ index + 1 }}
				</template>
				<template #item.title="{value}">
					<v-card height="auto" width="150" elevation="0" class="pa-1" border>
						{{value}}
					</v-card>
				</template>
				<template #item.currentValue="{value, index}">
					<v-table density="compact">
						<tbody>
						<template
							v-for="(val, key) in value.current"
						>
							<tr
								:key="`kp${key}${index}`"
								v-if="val"
							>

								<td align="left">
									<b>{{ key.toString().includes('Url') ? $t('photo') : $t(key.toString()) }}</b>
								</td>
								<td>
									<UtilPhotos
										v-if="key.toString().includes('Url')"
										:src="value.previous[key]"
									/>
									<span v-else>
										{{ value.previous[key] ? value.previous[key] : '' }}
									</span>
								</td>
								<td align="right">
									<UtilPhotos
										v-if="key.toString().includes('Url')"
										:src="val"
									/>
									<span v-else>
										{{ val ? val : '' }}
									</span>
								</td>
							</tr>
						</template>
						</tbody>
					</v-table>
				</template>
				<template #item.updatedAt="{value}">
					<UtilDateView
						:date="value"
						format="DD/MM/YYYY hh:mm A"
						:show-day="true "
					/>
				</template>
				<template #item.updatedBy="{value}">
					<div class="d-flex justify-end">
						<UtilUser
							:first-name="value?.firstname || ''"
							:last-name="value?.lastname || ''"
							:avatar-url="value?.coverbackground || ''"
						/>
					</div>
				</template>
			</v-data-table-virtual>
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