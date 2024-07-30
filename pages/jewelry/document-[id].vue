<script setup lang="ts">

const router = useRouter();
const jewelryId = computed(() => useRoute().params.id);

type Detail = {}
type Action = 'created' | 'design' | 'print' | 'cast' | 'assembly';

interface MainPG {
	title: string;
	photoUrl: string[];
	startDate: Date;
	endDate: Date;
	detail?: Detail;
}

type Progress = Record<Action, MainPG[]>
const progress = ref<Progress>({
	created: [
		{
			title: 'wasCreated',
			photoUrl: [],
			startDate: new Date('2024-07-24'),
			endDate: new Date('2024-07-24'),
		}
	],
	design: [
		{
			title: 'wasCreated',
			photoUrl: [],
			startDate: new Date('2024-07-24'),
			endDate: new Date('2024-07-24'),
		}
	],
	print: [
		{
			title: 'wasCreated',
			photoUrl: [],
			startDate: new Date('2024-07-24'),
			endDate: new Date('2024-07-24'),
		}
	],
	cast: [
		{
			title: 'wasCreated',
			photoUrl: [],
			startDate: new Date('2024-07-24'),
			endDate: new Date('2024-07-24'),
		}
	],
	assembly: [
		{
			title: 'wasCreated',
			photoUrl: [],
			startDate: new Date('2024-07-24'),
			endDate: new Date('2024-07-24'),
		}
	],
});
const color = (color: string) => {
	if (color === 'created') {
		return 'success'
	}
	return ''
}
</script>

<template>
	<div>
		<v-toolbar density="compact">
			<template #prepend>
				<v-btn
					@click="router.back()"
					color="indigo"
					variant="tonal"
					prepend-icon="mdi-arrow-left-circle"
					rounded
					:text="$t('return')"
				/>
			</template>
			<template #append>
				{{ jewelryId }}
			</template>
		</v-toolbar>
		<v-row justify="start">
			<v-col class="text-start">
				<v-timeline
					align="start"
					side="end"
					class="text-caption"
					fill-dot
				>
					
					<v-timeline-item
						icon="$edit"
					>
					
					</v-timeline-item>
				</v-timeline>
			</v-col>
			<v-col></v-col>
		
		</v-row>
	</div>
</template>

<style scoped>

</style>