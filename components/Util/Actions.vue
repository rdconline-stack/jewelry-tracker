<script
	setup
	lang="ts"
>
import type {Action} from "~/types/action";

interface Props {
	lists: Action[];
	item: any
}

defineProps<Props>();
</script>

<template>
	<v-menu location="left">
		<template v-slot:activator="{props}">
			<v-btn
				icon="mdi-more"
				variant="text"
				v-bind="props"
			></v-btn>
		</template>
		<template v-slot:default>
			<v-list
				class="pa-0"
				density="comfortable"
			>
				<slot name="top"></slot>
				<template v-for="action in lists">
					<v-list-item
						v-if="(action.showState ? item[action.showState] : !item[action.coverState])"
						:class="['text-body-2 font-weight-bold', action.color ? `text-${action.color}` : '']"
						@click="action.onChange(item)"
						:disabled="(
                            action.disableState ? item[action.disableState]
                        : !item[action.enableState]
                    )"
					>
						<template #prepend>
							{{ action.title }}
							<div v-if="action.disable">
								{{ action.disable(item) }}
							</div>
						</template>
						<template #append>
							<v-icon>{{ action.icon }}</v-icon>
						</template>
					</v-list-item>
					<v-divider></v-divider>
				</template>
				<slot name="bottom"></slot>
			</v-list>
		</template>
	</v-menu>
</template>

<style scoped>

</style>