<template>
  <header
    class="header bg-white d-flex justify-content-between align-items-stretch pl-4"
  >
    <router-link class="link d-flex align-items-center" to="/homeresto"
      >Home</router-link
    >
    <div class="nav">
      <routerLink
        class="list d-inline-flex justify-content-center align-items-center px-2"
        :to="{ name: 'searchbyname' }"
        >search meals</routerLink
      >
      <routerLink
        class="list d-inline-flex justify-content-center align-items-center px-2"
        :to="{ name: 'searchbyletter' }"
        >meals by letters</routerLink
      >
      <routerLink
        class="list d-inline-flex justify-content-center align-items-center px-2"
        :to="{ name: 'searchbyingredents' }"
      >
        meals by ingredents</routerLink
      >
    </div>
  </header>
</template>
<style>

.header {
  height: 50px;
}
.link {
  text-decoration: none;
  color: black;
}
.nav .list {
  text-decoration: none;
  color: black;
  height: 100%;
  transition: 0.3s;
}
.nav .list:hover {
  background-color: purple;
}
</style>
<script>
export default{
    name:'NavBar'
}</script>