<template>
  <div class="d-flex justify-content-center text-center gap-3 mt-2 mb-5">
    <router-link
      class="link"
      :to="{ name: 'searchbyletter', params: { letter } }"
      v-for="letter of letters"
      :key="letter"
    >
      {{ letter }}</router-link
    >
  </div>
  <!-- <div class="row">
    <div
      class="card col-lg-4 col-md-4 gap-5 p-6 gap-6"
      style="width: 18rem"
      v-for="meal in meals"
      :key="meal.idMeal"
    >
      <router-link :to="{ name: 'mealdetails', params: { id: meal.idMeal } }">
        <img
          :src="meal.strMealThumb"
          class="mb-2"
          :alt="meal.strMeal"
          style="max-width: 20rem"
        />
      </router-link>

      <div class="">
        <h5 class="">{{ meal.strMeal }}</h5>
        <p class="card-text">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Et repellat
          nulla obcaecati ipsam nisi. Laudantium numquam natus quod, expedita ab
          maxime hic, assumenda adipisci, dolore suscipit exercitationem optio
          doloribus pariatur.
        </p>

        <b-button href="#" variant="primary">Go somewhere</b-button>
      </div>
    </div>
  </div> -->

  <div class="row">
      <div class="card col-4 gap-col-3" v-for="meal in meals" :key="meal.idMeal">
        <router-link :to="{ name: 'mealdetails', params: { id: meal.idMeal } }">
          <img class="card-img-top" :src="meal.strMealThumb"
         
          :alt="meal.strMeal" />
        </router-link>
        <h5 class="card-title">{{ meal.strMeal }}</h5>
        <p class="card-text">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Et repellat
          nulla obcaecati ipsam nisi. Laudantium numquam natus quod, expedita ab
          maxime hic, assumenda adipisci, dolore suscipit exercitationem optio
          doloribus pariatur..
        </p>

        <div class="card-body">
          <a
            :href="meal.strYoutube"
            target="_blank"
            class="you text-decoration-none border border-danger-subtle px-3 py-2 rounded hover:bg-red"
            >YouTube</a
          >
        </div>
      </div>
    </div>
</template>
<script setup>
import { computed, watch } from "vue";
import store from "./store";
import { useRoute } from "vue-router";

const route = useRoute();
let letters = "abcdefghijklmnopqrstuvwxyz".split("");
watch(route, () => {
  store.dispatch("searchmealsbyletter", route.params.letter);
});
const meals = computed(() => store.state.mealsbyletter);
// onMounted(() => {
//   store.dispatch("searchmealsbyletter", route.params.letter);
// });
</script>
<style> .card{
  margin-bottom: 5px;
}</style>