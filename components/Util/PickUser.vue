<script setup lang="ts">
interface Prop {
    variant: 'single' | 'multi';
    filterRole?: string;
    label?: string;
    compact?: boolean;
    excludeIds?: number[];
}

const prop = defineProps<Prop>();
const emit = defineEmits(['selected', 'clear']);
const users = await useUser().list();
const selectedUser = ref<any>(null);
const selectedUsers = ref<any[]>();
const viewUser = ref<String>('');
const dialog = ref(false);
const filter = ref<any>({
    search: null,
});
const filteredStaffs = computed(() => {
    let filtered = users.value;
    if (filter.value.search) {
        filtered = filtered
            .filter(fi => {
                return (fi.profile.firstname + fi.profile.lastname + fi.username)
                    .toLowerCase()
                    .includes(filter.value.search.toLowerCase().toLocaleString().trim())
            });
    }
    return filtered;
});

const onSelectList = (events: any) => {
    if (prop.variant === 'single') {
        selectedUser.value = events[0];
    }
    if (prop.variant === 'multi') {
        selectedUsers.value = events;
    }
}
const validateSubmit = computed(() => {
    if (prop.variant === 'single') {
        if (!selectedUser.value) {
            return true;
        }
    }
    if (prop.variant === 'multi') {
        if (!selectedUsers.value && selectedUser.value.length === 0) {
            return true;
        }
    }
})
const disableRow = (id: number) => {
    if (prop.excludeIds) {
        return prop.excludeIds.includes(id);
    }
    return false;
}
const onClear = () => {
    selectedUser.value = null;
    selectedUsers.value = [];
    viewUser.value = '';
}
const onOpenDialog = () => {
    onClear();
    dialog.value = true;
}
const onCloseDialog = () => {
    onClear();
    dialog.value = false;
}
const onPickStaff = () => {
    if (prop.variant === 'single' && selectedUser.value) {
        viewUser.value = `${selectedUser.value.proifle}`;
        if (selectedUser.value.nickname) {
            viewUser.value += `(${selectedUser.value.nickname})`;
        }
        emit('selected', selectedUser.value.id)
    }
    if (prop.variant === 'multi' && selectedUsers.value) {
        selectedUsers.value?.forEach((item) => {
            viewUser.value += `${item.name} ,`;
        });
        emit('selected', selectedUsers.value?.map(item => item.id));
    }
    dialog.value = false;
}
</script>

<template>
    <div>
        <slot name="default" :active="onOpenDialog">
            <v-text-field
                variant="outlined"
                class="font-weight-bold text-caption"
                :density="compact ? 'compact' : 'comfortable'"
                :label="label"
                v-model="viewUser"
                hide-details
                readonly
                clearable
                @click:clear="()=> {
                    emit('clear');
                    onClear();
                    }"
            >
                <template v-slot:append>
                    <v-btn
                        variant="text"
                        color="success"
                        icon="mdi-account-arrow-up"
                        @click="onOpenDialog"
                    ></v-btn>
                </template>
            </v-text-field>
        </slot>
    </div>
    <div>
        <v-dialog
            v-model="dialog"
            width="auto"
            persistent
        >
            <v-card width="450">
                <v-card-title class="text-body-1 font-weight-bold">
                    <v-icon>mdi-account-star</v-icon>
                    {{ label || 'pick staff component label' }}
                </v-card-title>
                <v-divider></v-divider>
                <div class="d-flex align-center pa-3">
                    <v-text-field
                        variant="outlined"
                        density="comfortable"
                        :label="$t('search')"
                        hide-details
                        clearable
                        v-model="filter.search"
                    >
                    </v-text-field>
                </div>
                <v-card-text class="pa-0">
                    <v-list
                        density="comfortable"
                        height="450"
                        border
                        class="pa-0 overflow-y-auto"
                        lines="two"
                        :select-strategy="variant === 'single' ? 'single-independent' : 'classic'"
                        @update:selected="onSelectList"
                    >
                        <template
                            v-for="(item, i) in filteredStaffs"
                        >
                            <v-list-item
                                :disabled="disableRow(item.id)"
                                :value="item"
                                :subtitle="item.username"
                                color="indigo"
                            >
                                <template #prepend>{{ i + 1 }}. &nbsp;</template>
                                <template #title>
                                    <v-badge
                                        :model-value="disableRow(item.id)"
                                        :content="$t('selected')"
                                        color="red"
                                        floating
                                        inline
                                    >
                                        <strong>
                                            {{ item.profile.firstname }} {{ item.profile.lastname }}
                                        </strong>
                                    </v-badge>
                                </template>

                                <template #append>
                                    <v-avatar size="60">
                                        <UtilImage
                                            v-if="item.profile.coverbackground"
                                            :src="item.profile.coverbackground"
                                            :cover="true"
                                            size="60"
                                        ></UtilImage>
                                    </v-avatar>
                                    <!--                                            <span v-else>{{ item?.name[0] }}</span>-->
                                </template>
                            </v-list-item>
                            <v-divider v-if="i < users.length - 1"></v-divider>
                        </template>
                    </v-list>
                </v-card-text>
                <v-divider></v-divider>
                <v-card-actions>
                    <v-btn
                        :text="$t('close')"
                        @click="onCloseDialog"
                    >
                    </v-btn>
                    <v-spacer></v-spacer>
                    <v-btn
                        :text="$t('pick')"
                        color="success"
                        variant="elevated"
                        elevation="5"
                        append-icon="mdi-card-plus-outline"
                        :disabled="validateSubmit"
                        @click="onPickStaff"
                    >
                    </v-btn>
                </v-card-actions>
            </v-card>
        </v-dialog>
    </div>
</template>

<style scoped>

</style>