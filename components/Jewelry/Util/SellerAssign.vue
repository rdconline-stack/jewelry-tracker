<script
	setup
	lang="ts"
>
interface UserAssign {
	userId: number,
	fullName: string,
	avatarUrl: string
}

withDefaults(defineProps<{
	color?: 'primary' | 'secondary'
	type?: 'full' | 'mid'
}>(), {
	type: 'full'
});
const users = defineModel<UserAssign[]>({
	default: []
})
const remove = (index) => {
	if (index > -1) users.value.splice(index, 1);
}
</script>

<template>
	<div
	>
		<template v-if="users.length > 0">
			<div
				v-if="type === 'mid'"
				class="d-flex flex-row ga-1 bg-transparent"
			>
				<template
					v-for="user in users"
				>
					<v-hover #default="{props, isHovering}">
						<v-avatar
							v-bind="props"
							:size="isHovering ?45:  40"
							border
							style="margin-left: -10px"
							v-tooltip:top="user.fullName"
							:image="useImageUrl(user.avatarUrl, 120,120)"
							icon="mdi-account"
						></v-avatar>
					</v-hover>
				</template>
			</div>
			<v-sheet
				v-if="type === 'full'"
				max-width="600"
				class="d-flex flex-row overflow-x-auto ma-0"
			>
				<v-chip-group>
					<template
						v-for="(user,index) in users"
						:key="index"
					>
						<v-chip
							@click="remove(index)"
							variant="outlined"
							:prepend-avatar="useImageUrl(user.avatarUrl, 80, 80)"
						>{{ user?.fullName }}
						</v-chip>
					</template>
				</v-chip-group>
			</v-sheet>
		</template>
	</div>
</template>

<style scoped>

</style>