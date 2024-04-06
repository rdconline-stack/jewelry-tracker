<script setup lang="ts">
import type {Header} from "~/types/type";

interface Prop {
    label?: String;
    compact?: Boolean;
}
const prop = defineProps<Prop>();
const emit = defineEmits(['selected', 'clear']);
const loading = ref(false);
const users = ref<any[]>();
const selectedUser = ref<any>(null);
const viewUser = ref<String>('');
const dialog = ref(false);
const headers = ref<Header[]>([
    {
        title: 'ឈ្មោះ',
        key: 'name',
        align: 'start',
        sortable: false,
        width: 300
    },
    {
        title: 'Avatar',
        sortable: false,
        key: 'coverbackground'
    }
]);

const getHolder = async () => {
    loading.value = true;
    const data: any = await useMaterial().listHolder();
    users.value = data.value
    loading.value = false;
}
onMounted(() => {
    getHolder();
})
const onClear = () => {
    selectedUser.value = null;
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
    if (selectedUser.value) {
        viewUser.value = `${selectedUser.value[0].firstname}  ${selectedUser.value[0].lastname}`;
        emit('selected', selectedUser.value[0].userId);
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
                v-model="viewUser"
                hide-details
                readonly
                clearable
                :density="compact ? 'compact' : 'comfortable'"
                :label="label"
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
        <v-dialog
            v-model="dialog"
            width="auto"
            persistent
        >
            <v-card width="auto">
                <v-card-title class="text-body-1 font-weight-bold">
                    <v-icon>mdi-account-star</v-icon>
                    {{ label || 'pick staff component label' }}
                </v-card-title>
                <v-divider></v-divider>
                <v-card-text class="pa-0">
                    <v-data-table-virtual
                        height="450"
                        fixed-header
                        hover
                        :headers="headers"
                        :items="users"
                        show-select
                        return-object
                        item-value="id"
                        v-model="selectedUser"
                        density="default"
                        select-strategy="single"
                    >
                        <template #item.name="{item}">
                            <strong class="my-5">{{ item.firstname }} {{ item.lastname }}</strong>
                        </template>
                        <template #item.coverbackground="{value}">
                            <v-avatar v-if="value" size="60">
                                <v-img :src="value"></v-img>
                            </v-avatar>
                        
                        </template>
                    </v-data-table-virtual>
                </v-card-text>
                <v-divider></v-divider>
                <v-card-actions>
                    <v-btn
                        @click="onCloseDialog"
                    >close
                    </v-btn>
                    <v-spacer></v-spacer>
                    <v-btn
                        color="success"
                        variant="elevated"
                        elevation="5"
                        append-icon="mdi-card-plus-outline"
                        :disabled="!selectedUser || selectedUser.length === 0"
                        @click="onPickStaff"
                    >
                        ជ្រើសរើស
                    </v-btn>
                </v-card-actions>
            </v-card>
        </v-dialog>
    </div>
</template>

<style scoped>

</style>