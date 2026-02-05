import axiosclient from "@/axiosclient"
export function searchmeals({commit},keyword){
    axiosclient.get(`/search.php?s=${keyword}`)
.then(({data})=>{
    commit('setsearchedmeals',data.meals)
})
}
export function searchmealsbyletter({commit},letter){
    axiosclient.get(`/search.php?f=${letter}`)
.then(({data})=>{
    commit('setmealsbyletter',data.meals)
})
}
export function searchmealsbyingrdient({commit},ing){
    axiosclient.get(`/filter.php?i=${ing}`)
.then(({data})=>{
    commit('setmealsbyingredient',data.meals)
})
}
