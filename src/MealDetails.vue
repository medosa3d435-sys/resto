<template>
  <div class="col-8 justify-content-center p-2">
    <h1 class="p-2">{{ meal.strMeal }}</h1>
    <img :src="meal.strMealThumb" :alt="meal.strMeal" />
    <div class="row">
      <div class="d-flex justify-content-between pb-3 pt-3">
        <div>category:> {{ meal.strCategory }}</div>
        <div>Area:> {{ meal.strArea }}</div>
        <div>tags:> {{ meal.strTags }}</div>
      </div>
    </div>
    <div class="row">
      <div class="col-6">
        <h2>ingredents</h2>
        <ul>
          <template v-for="(e, ind) of new Array(20)" :key="ind">
            <li v-if="meal[`strIngredient${ind + 1}`]">
              {{ meal[`strIngredient${ind + 1}`] }}
            </li>
          </template>
        </ul>
      </div>

      <div class="col-6">
        <h2>measures</h2>
        <ul>
          <template v-for="(e, ind) of new Array(20)" :key="ind">
            <li v-if="meal[`strMeasure${ind + 1}`]">
              {{ meal[`strMeasure${ind + 1}`] }}
            </li>
          </template>
        </ul>
      </div>
    </div>
    <div class="d-flex justify-content-between p-8">
      <a class="btn btn-danger" :href="meal.strYoutube">go to youtube</a>
      <a class="btn btn-primary" :href="meal.strSource">view source</a>
    </div>
  </div>
</template>

<script setup>
import { useRoute } from "vue-router";
import { onMounted, ref } from "vue";
import axiosclient from "./axiosclient";
const meal = ref({});
const route = useRoute();
onMounted(() => {
  axiosclient.get(`/lookup.php?i=${route.params.id}`).then(({ data }) => {
    meal.value = data.meals[0] || {};
  });
});
</script>
