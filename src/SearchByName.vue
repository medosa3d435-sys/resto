<template>
  <div class="pt-3 pb-5">
    <input
      v-model="keyword"
      type="text"
      class="rounded border-2 border border-secondary col-12 p-2"
      placeholder="Search for meals"
      @change="searchmeals"
    />
  </div>
  <div class="row">
    <div
      v-for="meal in meals"
      :key="meal.idMeal"
      class="col-lg-4 col-md-4 gap-5 p-6 box"
    >
      <router-link :to="{ name: 'mealdetails', params: { id: meal.idMeal } }">
        <img :src="meal.strMealThumb" />
      </router-link>
      <h3 class="p-3">{{ meal.strMeal }}</h3>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Et repellat
        nulla obcaecati ipsam nisi. Laudantium numquam natus quod, expedita ab
        maxime hic, assumenda adipisci, dolore suscipit exercitationem optio
        doloribus pariatur.
      </p>
      <div class="d-flex justify-content-between p-3">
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
import { computed, onMounted, ref } from "vue";
import store from "./store";
import { useRoute } from "vue-router";
const route = useRoute();
const meals = computed(() => store.state.searchedmeals);
const keyword = ref("");
function searchmeals() {
  store.dispatch("searchmeals", keyword.value);
}
onMounted(() => {
  keyword.value = route.params.name;

  if (keyword.value) {
    searchmeals();
  }
});
</script>
<style>
img {
  width: 100%;
  height: fit-content;
  border-radius: 10px;
}
.box {
  margin-bottom: 10px;
  gap: 5px;
  /* box-shadow: 8px 8px 24px -17px rgba(66, 68, 90, 1); */
  border-radius: 10px;
}
.you {
  color: black;
  transition: 0.3s;
}
.you:hover {
  background-color: brown;
  color: white;
}
</style>
