<script
	setup
	lang="ts"
>
const shape = defineModel<string>('shape');
const shapes = useState<any[]>('stoneShape')
</script>

<template>
	<v-select
		variant="outlined"
		:label="$t('shape')"
		:items="shapes"
		item-title="shapeName"
		item-value="shapeName"
		hide-details
		v-model="shape"
	>
		<template #item="{item, props}">
			<v-list-item
				v-bind="props"
			>
				<template #title="{title}">
					<span class="text-uppercase px-2 font-weight-bold">{{ title }}</span>
				</template>
				<template #prepend>
					<UtilImage
						:border="false"
						:cover="true"
						:width="50"
						:height="50"
						:src="item.raw.avatarUrl"
					/>
				</template>
			</v-list-item>
		</template>
		<template #selection="{item}">
			<v-sheet class="d-flex flex-row ga-3 align-center">
				<UtilImage
					:border="false"
					:cover="true"
					:width="25"
					:height="25"
					:src="item.raw.avatarUrl"
				/>
				<strong class="text-uppercase">{{ item.raw.shapeName }}</strong>
			</v-sheet>
		</template>
	</v-select>
</template>

<style scoped>

</style>