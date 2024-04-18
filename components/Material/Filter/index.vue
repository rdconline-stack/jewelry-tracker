<script setup lang="ts">

const filter = ref<any>({

});
const emit =  defineEmits(['search'])
const onCreateHolder = async (id: number) => {
    const res = await useMaterial().upsertHolder({
        userId: id, isActive: true
    });
    if(res){
        emit('search')
    }
}

const onSearch = () => {
    filterState.value = {
        ...filter.value,
        ...filter.value
    };
}
const filterState = useState('materialFilter', () => {});
</script>

<template>
    <div class="d-flex flex-row align-center pa-3 ga-2">
<!--        <v-sheet width="200">-->
<!--            <v-select-->
<!--                variant="outlined"-->
<!--                density="comfortable"-->
<!--                label="អ្នកកាន់ស្តុក"-->
<!--                prepend-inner-icon="mdi-account-star"-->
<!--                hide-details-->
<!--            >-->
<!--            </v-select>-->
<!--        </v-sheet>-->
        <v-sheet width="200">
            <v-text-field
                variant="outlined"
                density="comfortable"
                label="ស្វែងរក"
                hide-details
            >
            </v-text-field>
        </v-sheet>
        <v-btn
            @click="onSearch"
            variant="elevated"
            icon="mdi-magnify"
        ></v-btn>
        <v-spacer></v-spacer>
        
        <v-sheet>
            <UtilPickUser
                variant="single"
                label="បង្កើតអ្នកកាន់ស្តុក"
                @selected="arg => {
                    onCreateHolder(arg);
                    emit('search')
                }"
            >
                
                <template #default="{active}">
                    <v-btn
                        text="បង្កើតអ្នកកាន់ស្តុក"
                        prepend-icon="mdi-account-plus-outline"
                        variant="tonal"
                        color="indigo"
                        class="font-weight-bold"
                        elevation="5"
                        @click="active"
                    ></v-btn>
                </template>
            </UtilPickUser>
        </v-sheet>
    </div>
</template>

<style scoped>

</style>