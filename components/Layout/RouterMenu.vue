<script
	setup
	lang="ts"
>
interface MenuItem {
	icon?: string,
	link: string,
	notify?: string,
	title: string,
}

interface Props {
	icon?: string,
	link?: string,
	notify?: string,
	title: string,
	devOnly?: boolean,
	children?: MenuItem[] | null
}

const props = withDefaults(defineProps<Props>(), {
	devOnly: false,
	children: null
});
const notifiables = useState('notify');
const totalNotify = computed(() => {
	if (props.children?.length && notifiables.value) {
		return props.children.reduce((acc, next) => acc + (notifiables.value[next.notify] || 0), 0);
	}
	return 0;
})
</script >

<template >
	<v-btn
		variant="text"
		:prepend-icon="icon"
		:to="link"
		v-if="(children || []).length == 0"
	>
		<v-badge
			color="error"
			:content="notifiables ? notifiables[(notify)] : 0"
			:model-value="!!(notifiables && notifiables[notify])"
			floating
			bordered
		>
			<span >{{ title }}</span > {{ devOnly ? '(dev)' : '' }}
		</v-badge >
	
	</v-btn >
	<v-menu
		open-on-hover
		v-else
	>
		<template v-slot:activator="{ props }">
			<v-btn
				variant="text"
				v-bind="props"
				:prepend-icon="icon"
				append-icon="mdi-menu-down"
			>
				<v-badge
					color="error"
					:content="totalNotify"
					:model-value="(totalNotify > 0)"
					floating
					bordered
				>
					<span >{{ title }}</span > {{ devOnly ? '(dev)' : '' }}
				</v-badge >
			</v-btn >
		</template >
		
		<v-list >
			<v-list-item
				v-for="(item, index) in children"
				:value="item.link"
				:key="index"
				:to="item.link"
				class="text-primary"
			>
				<template #prepend>
					<v-icon :icon="item.icon"/>
				</template >
				<v-list-item-title >{{ item.title }}</v-list-item-title >
				<template #append>
					<v-chip
						v-if="!!(notifiables && notifiables[item.notify])"
						density="comfortable"
						color="red"
					>
						{{ notifiables ? notifiables[(item.notify)] : 0 }}
					</v-chip >
				</template >
			</v-list-item >
		</v-list >
	</v-menu >
</template >

<style scoped>

</style >