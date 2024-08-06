<script lang="ts" setup>

const menu: Ref<any[]> = useMenu().list;
const notify = useState('notify');
onMounted(() => {
	useNotify().list();
    useCustomer().list();
})

</script>


<template>
	<v-layout>
		<v-app-bar
			color="primary"
			density="compact"
			elevation="1"
		>
			<template v-slot:prepend>
				<v-btn variant="tonal" icon="mdi-home" :href="useRuntimeConfig().public.mainAppLink"></v-btn>

			</template>
			<template v-slot:append>
                <client-only>

                    <v-btn icon="mdi-home" to="/"></v-btn>
                    <template v-for="m in menu">
                        <v-btn
                            variant="text"
                            :prepend-icon="m.icon"
                            :to="m.link"
                        >
                            <v-badge
                                color="error"
                                :content="notify ? notify[m.notify] : 0"
                                :model-value="!!(notify && notify[m.notify])"
                                floating
                                bordered
                            >
                                <span>{{ m.title }}</span> {{m.devOnly ? '(dev)': ''}}
                            </v-badge>

                        </v-btn>&nbsp;
                    </template>
                </client-only>
				<v-divider vertical class="mx-3"></v-divider>
				<LayoutMyProfile/>
				<v-divider vertical class="mx-3"></v-divider>
				<div>
					<UtilLanguage/>
				</div>
			</template>

		</v-app-bar>
		<v-main>
			<slot></slot>
		</v-main>

	</v-layout>
</template>

<style scoped></style>
