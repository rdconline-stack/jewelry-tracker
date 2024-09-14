<script
	setup
	lang="ts"
	generic="T"
>
import type {GroupsAction} from "~/types/action";

const prop = withDefaults(defineProps<{
	icon?: string;
	item: any;
	actions: GroupsAction<T>[];
}>(), {
	icon: 'mdi-dots-vertical'
})

const actions = computed(() => prop.actions);

</script>

<template>
	<v-menu>
		<template #activator="{props}">
			<v-btn
				variant="text"
				size="small"
				v-bind="props"
				color="primary"
				:icon
			/>
		</template>
		<v-list
			class="pa-0 ma-0"
		>
			<template
				v-for="(action,i) in actions"
			>
				<v-divider v-if="i > 0 "></v-divider>
				<v-list-subheader v-if="action.type==='subheader'">
					{{ action.title }}
				</v-list-subheader>
				
				<div v-else>
					<v-hover #default="{props, isHovering}">
						<v-list-item
							v-bind="props"
							:class="`text-${action.color}-accent-4`"
							v-if="action.show(item)"
							:disabled="action.disable(item)"
							@click="action.onClick(item)"
						>
							<template #append>
								<v-icon
									:icon="action.icon"
								></v-icon>
							</template>
							<template #title>
								<span
									class="text-body-2"
									:class="{'font-weight-bold' : isHovering}"
								>{{ action.title }}</span>
							</template>
						</v-list-item>
					</v-hover>
				
				</div>
			</template>
		</v-list>
	</v-menu>
</template>

<style scoped>

</style>