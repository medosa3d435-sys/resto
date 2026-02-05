<template>
<div class=" main d-flex pt-3  flex-column "></div>
</template>
<script setup>
import { computed, onMounted, ref } from "vue";
import store from "../store";
import axiosclient from "@/axiosclient";

const meals = computed(() => store.state.meals);
const ingredents = ref([])
console.log(meals);
onMounted(async() => {
 const response= await axiosclient.get('/list.php?i=list');
  console.log(response.data);
  ingredents.value = response.data
});
</script>
<style>
.link{
  text-decoration: none;
color: black;

}
.main{
min-height: 100vh; 
}</style>
