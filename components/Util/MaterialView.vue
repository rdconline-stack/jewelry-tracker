<script
	setup
	lang="ts"
>
interface Props {
	code?: string | null;
	level?: number | null;
	actualLevel?: number | null;
	size?: 'small' | 'medium' | 'large';
	variant?: 'tonal' | 'text' | 'flat'
	transaction?: boolean
}

const prop = withDefaults(defineProps<Props>(), {
	code: null,
	level: null,
	variant: 'text',
	transaction: false,
});
const getColor = () => {
	if (prop.code === 'k' || prop.code === 'K') {
		return 'orange-darken-3'
	} else if (prop.code === 's' || prop.code === 'S') {
		return 'grey'
	} else {
		return ''
	}
}
const balance = computed(() => {
	if (prop.level && prop.actualLevel) {
		const b = Number(prop.actualLevel) - Number(prop.level)
		return {
			color: b < 0 ? 'error' : b > 0 ? 'success' : '',
			value: formatNum(b, 'standard', 2, true) + '%'
		}
	} else {
		return false
	}
})
</script>

<template>
	<div class="d-flex flex-row align-center">
		<v-chip
			density="compact"
			class="text-uppercase font-weight-bold"
			:variant
			:text="`${code}-${level}%${actualLevel? (' => ' + actualLevel) : ''}`"
			:color="getColor()"
			:size
		>
			{{ code }}-{{ level }}%
		</v-chip>
		<v-badge
			floating
			offset-x="15"
			offset-y="5"
			color="transparent"
			v-if="actualLevel"
		>

			<template #default><span class="font-weight-light text-caption text-indigo">>{{ actualLevel }}</span>
			</template>
			<template #badge>
				<v-chip
					:color="balance?.color"
					variant="text"
					size="x-small"
					class="font-weight-bold"
				>{{ balance?.value }}
				</v-chip>
			</template>
		</v-badge>
	</div>
</template>

<style scoped>

</style>