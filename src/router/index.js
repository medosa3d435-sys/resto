import DefaultLayout from "@/components/DefaultLayout.vue";
import HomeResto from "@/components/HomeResto.vue";
import MealDetails from "@/MealDetails.vue";
import SearchByIngredents from "@/SearchByIngredents.vue";
import SearchByLetter from "@/SearchByLetter.vue";
import SearchByName from "@/SearchByName.vue";
import { createRouter, createWebHistory } from "vue-router";
const routes = [
    {
        path: "/", component: DefaultLayout, children: [
            { path: '/HomeResto', component: HomeResto, name: 'homeresto' },
            { path: '/by-name/:name?', component: SearchByName, name: 'searchbyname' },
            { path: '/by-letter/:letter?', component: SearchByLetter, name: 'searchbyletter' },
            { path: '/by-ingredents/:ingredents?', component: SearchByIngredents, name: 'searchbyingredents' },
            { path: '/meal/:id', component: MealDetails, name: 'mealdetails' },
        ]
    },

]
const router = createRouter({
    history: createWebHistory(),
    routes
})
export default router