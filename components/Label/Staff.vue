<script setup lang="ts">
interface Props {
    staffs: number[],
    variant?: 'tonal' | 'elevated'
}

defineProps<Props>();
</script>

<template>
    <v-card
        label
        elevation="5"
        :variant="variant || 'elevated'"
        class="py-2"
    >
        <LogicStaffList :ids="staffs" v-slot="{staffList}">
            <div class="d-flex flex-row align-center ma-1 ga-2">
                <div v-if="staffList.length > 1">
                    <v-menu>
                        <template #activator="{props}">
                            <v-btn
                                variant="text"
                                size="small"
                                icon="mdi-arrow-down"
                                v-bind="props"
                            ></v-btn>
                        </template>
                        <template #default>
                            <v-list class="pa-0">
                                <template v-for="(staff, index) in staffList">
                                    <v-divider v-if="index >=1"></v-divider>
                                    <div class="d-flex flex-row align-center ma-1 ga-2">
                                        <LogicStaff
                                            :id="staff?.id"
                                            v-slot="{fullName, nickname, gender, avatarUrl, positionId}"
                                        >
                                            <LogicGender :gender="gender" #="{color, icon}">
                                                <v-badge :color="color" :icon="icon">
                                                    <v-avatar size="38">
                                                        <UtilImage
                                                            size="38"
                                                            :src="avatarUrl"
                                                        >
                                                        </UtilImage>
                                                    </v-avatar>
                                                </v-badge>
                                            </LogicGender>

                                            <v-sheet width="140" class="text-end text-caption font-weight-bold">
                                                {{ fullName || $t('undefined') }}
                                                <strong>{{nickname}}</strong>
                                                <div class="text-caption">
                                                    <LogicStaffPosition
                                                        :id="positionId"
                                                        #="{title}"
                                                    >
                                                        {{title}}
                                                    </LogicStaffPosition>
                                                </div>
                                            </v-sheet>
                                        </LogicStaff>
                                    </div>
                                </template>
                            </v-list>
                        </template>
                    </v-menu>
                </div>
                <LogicStaff
                    :id="staffList[0]?.id"
                    v-slot="{fullName, nickname, gender, avatarUrl, positionId}"
                >
                    <LogicGender :gender="gender" #="{color, icon}">
                        <v-badge :color="color" :icon="icon">
                            <v-avatar size="38">
                                <UtilImage
                                    size="38"
                                    :src="avatarUrl"
                                >
                                </UtilImage>
                            </v-avatar>
                        </v-badge>
                    </LogicGender>

                    <v-sheet width="140" class="text-end text-caption font-weight-bold">
                        {{ fullName || $t('undefined') }}
                        <strong>{{nickname}}</strong>
                        <div class="text-caption">
                            <LogicStaffPosition
                                :id="positionId"
                                #="{title}"
                            >
                                {{title}}
                            </LogicStaffPosition>
                        </div>
                    </v-sheet>
                </LogicStaff>

            </div>
        </LogicStaffList>
    </v-card>
</template>

<style scoped>

</style>