<template>
  <nav class="my_nav">
    <div class="logo">
      <img src="@/assets/logo.jpg" alt="logo" />
    </div>
    <div class="links">
      <ul>
        <!-- <li><router-link to="/">Home</router-link></li>
        <li><router-link :to="{name: 'about'}">About</router-link></li>
        <li><router-link to="/profile">Profile</router-link></li>
        <li><router-link to="/form">Form</router-link></li>
        <li><router-link to="/api-form">Students</router-link></li>
        <li><router-link to="/filter-products">ProductsFilter</router-link></li> -->
        <li v-for="link in myRoutes" :key="link.name">
          <router-link v-if="link.name == 'profile'" :to="{name:link.name,params: {userId: '150'},query:{age:29}}">{{ link.meta.title }}</router-link>
          <router-link v-else-if="link.name!='not-found'" :to="{name:link.name}">{{ link.meta.title }}</router-link>
        </li>
        
      </ul>
    </div>
    <div class="btns">
      <button>LOGIN</button>
      <button>SIGN UP</button>
    </div>
  </nav>
</template>

<script>
export default {
  data() {
    return {
      logo: 'My Logo',
      myRoutes: [],
    }
  },
  mounted() {
    this.myRoutes = this.$router.options.routes
  },
}
</script>

<style scoped>
/* * {
    margin:0;
    padding:0
} */
.my_nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #b9cdb9;
  box-shadow: 1px 0px 2px 1px black;
  color: white;
  font-weight: bold;
}

ul {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  list-style: none;
}

img {
  width: 80px;
  padding: 0;
  margin: 0;
}

button {
  background-color: green;
  color: white;
  height: 30px;
  margin: 5px;
}
</style>
