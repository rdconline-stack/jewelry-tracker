<script
	setup
	lang="ts"
>
import type {Header} from "~/types/type";

const props = withDefaults(defineProps<{
	serviceType: 'cast' | 'entry'
	serviceId: number,
	hideFooter?: boolean;
	minusHeight?: number;
}>(), {hideFooter: false, minusHeight: 200});
const emit = defineEmits<{
	(e: 'close', item: null): void
}>()
const headers = ref<Header[]>([
	// {
	// 	title: $t('index'),
	// 	key: 'index',
	// 	width: 20,
	// 	sortable: false,
	// 	align: 'center'
	// },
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
		title: $t('date'),
	},
	{
		key: 'updatedBy',
		title: $t('updatedBy'),
		value: 'updatedByProfile',
		align: 'end'
	},

]);
const loading = ref(false);
const items = ref<any[]>()
const fetchData = async () => {
	loading.value = true;
	const data = await useUtil().serviceNote(props.serviceId, props.serviceType);
	if (data) {
		items.value = data;
		items.value = items.value?.reverse();
	}
	loading.value = false
}
onMounted(async () => {
	await fetchData();
})
</script>

<template>
	<v-card
		min-width="1100"
	>
		<v-data-table-virtual
			density="comfortable"
			fixed-header
			:headers
			:loading
			:items
			:height="$vuetify.display.height - minusHeight"
			hover
		>
			<template #top>
				<div class="d-flex flex-row align-center pa-2">
					<div>
						<slot name="cast"/>
						<slot name="entry"/>
					</div>
					<v-spacer/>
					<v-btn
						class="font-weight-bold"
						rounded
						text="refresh"
						variant="tonal"
						size="small"
						append-icon="mdi-refresh"
						@click="fetchData"
					/>
				</div>
				<v-divider/>
			</template>
			<template #no-data>
				<UtilEmpty
					image="/empty.png"
					:text="$t('noTransaction')+'!'"
				/>
			</template>
			<template #loading>
				<UtilLoading/>
			</template>
			<template #item.index="{index}">
				{{ index + 1 }}
			</template>
			<template #item.title="{value}">
				<v-card
					height="auto"
					min-width="150"
					elevation="0"
					class="pa-1"
				>
					{{ value }}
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
								<b v-else>
									{{ value.previous[key] ? value.previous[key] : '' }}
								</b>
							</td>
							<td align="right">
								<UtilPhotos
									v-if="key.toString().includes('Url')"
									:src="val"
								/>
								<b v-else>
									{{ val ? val : '' }}
								</b>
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
				<div class="d-flex align-end justify-end">
					<UtilUserCreatedByProfile
						v-if="value"
						:item="value"
					/>
				</div>
			</template>
		</v-data-table-virtual>
		<v-divider></v-divider>
		<v-card-actions v-if="!hideFooter">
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