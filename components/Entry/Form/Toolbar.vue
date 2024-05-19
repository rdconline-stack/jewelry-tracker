<script setup lang="ts">
    import {netLevels} from "~/types/util";

    const materials = useState<any[]>('materials');
    const levels: any[] = netLevels;
    const entryCategory = inject('entryCategory');
    const entryFormData = inject('entryFormData');
</script>
<template>
    <v-toolbar
            density="compact"
            elevation="2"
            :color="entryCategory?.color"
    >
        <v-btn
                icon="mdi-arrow-left"
                dark
                to="/entry"
        >
        </v-btn>
        <v-toolbar-title class="text-body-1 font-weight-bold">
            {{ `${$t('addEntry')} ${entryCategory?.title}` }}
            <v-icon>{{ entryCategory?.icon }}</v-icon>
        </v-toolbar-title>
        <v-spacer></v-spacer>
        <v-toolbar-items v-if="entryFormData">
            <template v-if="entryCategory?.isMaterialStrict">
                <v-sheet width="150" class="bg-transparent">
                    <v-select
                            :items="materials || []"
                            :label="$t('material')"
                            item-value="code"
                            item-title="name"
                            v-model="entryFormData.materialCode"
                            density="comfortable"
                            hide-details
                            @update:modelValue="$emit('update:materialCode', {materialCode: $event})"
                    />
                </v-sheet>
                <v-sheet width="200" class="bg-transparent">
                    <v-select
                            :items="levels"
                            :label="$t('netLevel')"
                            v-model="entryFormData.netLevel"
                            density="comfortable"
                            hide-details
                    >
                        <template #append-inner>
                            %
                        </template>
                        <template #append>
                            +/-{{ entryCategory?.strictTolerant }}%
                        </template>
                    </v-select>
                </v-sheet>
                <v-list-item
                        :title="$t('materialStrict')"
                ></v-list-item>
            </template>
        </v-toolbar-items>
    </v-toolbar>
</template>


<style scoped>

</style>