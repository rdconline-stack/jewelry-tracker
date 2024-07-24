<script setup lang="ts">
const categories = await useEntryCategory().list();
const editDialog = ref(false);
const editingData = ref();
const onUpsert = (item: any) => {
    editingData.value = {...item};
    editDialog.value = true;
}
const colors = ['yellow', 'orange', 'red', 'purple', 'blue', 'green', 'brown'];
const toggleColor = ref();
const loading = ref(false);
const onSave = async () => {
    loading.value = true;
    const res = await useEntryCategory().upsert({
        id: editingData.value.id,
        title: editingData.value.title,
        isPhotoRequired: editingData.value.isPhotoRequired,
        isMaterialStrict: editingData.value.isMaterialStrict,
        strictTolerant: editingData.value.strictTolerant,
        sortOrder: editingData.value.sortOrder,
        color: editingData.value.color,
        icon: editingData.value.icon
    });
    loading.value = false;
    if (res) {
        useEntryCategory().list(true);
        editDialog.value = false;
    }
}
</script>
<template>
    <v-sheet max-width="1600">
        <v-data-iterator
            :items="categories"
            item-value="id"
            :items-per-page="18"
        >
            <template v-slot:default="{ items, isExpanded, toggleExpand }">
                <v-row>
                    <v-col
                        v-for="item in items"
                        :key="item.raw.id"
                        cols="12"
                        md="3"
                        lg="2"
                        sm="4"
                    >
                        <v-card :class="`bg-${item.raw.color}-lighten-5`" elevation="5">
                            <v-card-title class="d-flex align-center">
                                <v-icon
                                    :color="item.raw.color"
                                    :icon="item.raw.icon"
                                    size="18"
                                    start
                                ></v-icon>

                                <h4>{{ item.raw.title }}</h4>
                            </v-card-title>

                            <v-card-text>
                                <v-table density="compact">
                                    <tbody>
                                    <tr align="right">
                                        <th>{{ `🧲 ${$t('materialStrict')}` }}</th>

                                        <td>
                                            <v-icon :color="item.raw.isMaterialStrict ? 'success' : 'error'">
                                                {{ item.raw.isMaterialStrict ? '$success' : '$error' }}
                                            </v-icon>
                                        </td>
                                    </tr>

                                    <tr align="right">
                                        <th>{{ `📐 ${$t('strictTolerant')}` }}</th>

                                        <td>+/-{{ item.raw.strictTolerant }}%</td>
                                    </tr>
                                    <tr align="right">
                                        <th>{{ `🪜 ${$t('sortOrder')}` }}</th>

                                        <td>{{ item.raw.sortOrder }}</td>
                                    </tr>
                                    <tr align="right">
                                        <th>{{ `📸 ${$t('photoRequired')}` }}</th>

                                        <td>
                                            <v-icon :color="item.raw.isPhotoRequired ? 'success' : 'error'">
                                                {{ item.raw.isPhotoRequired ? '$success' : '$error' }}
                                            </v-icon>
                                        </td>
                                    </tr>
                                    </tbody>
                                </v-table>
                            </v-card-text>

                            <div class="d-flex justify-end">
                                <v-btn
                                    :prepend-icon="'$edit'"
                                    variant="tonal"
                                    @click="() => onUpsert(item.raw)"
                                ></v-btn>
                            </div>
                        </v-card>
                    </v-col>
                </v-row>
            </template>
            <template v-slot:footer="{ page, pageCount, prevPage, nextPage }">
                <div class="d-flex align-center justify-center pa-4">
                    <v-btn
                        :disabled="page === 1"
                        density="comfortable"
                        icon="mdi-arrow-left"
                        variant="tonal"
                        rounded
                        @click="prevPage"
                    ></v-btn>

                    <div class="mx-2 text-caption">
                        Page {{ page }} of {{ pageCount }}
                    </div>

                    <v-btn
                        :disabled="page >= pageCount"
                        density="comfortable"
                        icon="mdi-arrow-right"
                        variant="tonal"
                        rounded
                        @click="nextPage"
                    ></v-btn>
                </div>
            </template>
        </v-data-iterator>
        <v-fab
            class="me-4"
            icon="mdi-plus"
            location="top end"
            absolute
            offset
            @click="() => onUpsert({})"
        ></v-fab>
        <v-dialog v-model="editDialog" width="500">
            <v-card>
                <v-card-title>{{ $t('entryCategory') }}</v-card-title>
                <v-form class="px-5">
                    <v-text-field :label="$t('title')" v-model="editingData.title"></v-text-field>
                    <div class="d-flex justify-space-between">
                        <v-checkbox :label="$t('materialStrict')" v-model="editingData.isMaterialStrict"></v-checkbox>
                        <v-sheet width="150">
                            <v-text-field :label="$t('strictTolerant')" type="number"
                                          v-model="editingData.strictTolerant"></v-text-field>
                        </v-sheet>
                    </div>
                    <div class="d-flex justify-space-between">
                        <v-checkbox :label="$t('photoRequired')" v-model="editingData.isPhotoRequired"></v-checkbox>
                        <v-sheet width="150">
                            <v-text-field :label="$t('sortOrder')" type="number"
                                          v-model="editingData.sortOrder"></v-text-field>
                        </v-sheet>
                    </div>
                    <v-slide-group
                        mandatory
                        v-model="toggleColor"
                        @update:model-value="args => {
                        if(args > 0) {
                            editingData.color = (colors || [])[args - 1];
                        }else{
                            editingData.color = null;
                        }
                    }"
                    >
                        <v-slide-group-item
                            v-slot="{ isSelected, toggle }"
                        >
                            <v-badge :model-value="isSelected" color="primary" offset-x="10" offset-y="10">
                                <template #badge>
                                    <v-icon>mdi-check</v-icon>
                                </template>
                                <v-btn
                                    class="ma-2"
                                    rounded
                                    @click="toggle"
                                    color="white"
                                    icon=""
                                    size="x-small"
                                >
                                </v-btn>
                            </v-badge>
                        </v-slide-group-item>
                        <v-slide-group-item
                            v-for="color in colors"
                            :key="`ec${color}`"
                            v-slot="{ isSelected, toggle }"
                        >
                            <v-badge :model-value="isSelected" color="primary" offset-x="10" offset-y="10">
                                <template #badge>
                                    <v-icon>mdi-check</v-icon>
                                </template>
                                <v-btn
                                    class="ma-2"
                                    rounded
                                    @click="toggle"
                                    :value="color"
                                    :color="color"
                                    icon=""
                                    size="x-small"
                                >
                                </v-btn>
                            </v-badge>
                        </v-slide-group-item>
                    </v-slide-group>
                </v-form>
                <v-card-actions>
                    <v-btn color="secondary" @click="editDialog = false">{{ $t('cancel') }}</v-btn>
                    <v-spacer></v-spacer>
                    <v-btn variant="flat" prepend-icon="mdi-floppy" @click="onSave" :loading="loading">
                        {{ $t('save') }}
                    </v-btn>
                </v-card-actions>
            </v-card>
        </v-dialog>
    </v-sheet>
</template>
