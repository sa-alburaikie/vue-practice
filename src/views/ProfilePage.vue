<template>
  <div class="profile">
    <h3>This is Profile Page</h3>
    <hr style="margin: 30px 0 30px 0;" />
    <ul>
      <li><RouterLink :to="{ name: 'my-learning' }">My Learning</RouterLink></li>
      <li><RouterLink :to="{ name: 'my-wishlist' }">My Wishlist</RouterLink></li>
    </ul>
    <hr style="margin: 30px 0 30px 0;"/>
    <RouterView></RouterView>
    <!-- <button @click="$router.push('/')">Return To Home</button> -->
    <button style="margin-top: 100px" @click="$router.push({ name: 'index' })">Return To Home</button>
  </div>
</template>

<style scoped>
.profile {
  margin-top: 40px;
}
.profile button {
  margin-top: 20px;
}

ul {
  list-style: none;
  display: flex;
  justify-content: center;
  gap: 20px;
}
</style>
