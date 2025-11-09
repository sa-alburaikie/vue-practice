<template>
  <div class="main">
    <!-- <the-nav></the-nav> -->
    <h1>This is my main page</h1>
    <TheContent
      :students="students"
      :active="active"
      @change="changeActiveWithParameter($event)"
      @changeActive="changeState"
    />
    <the-form>
      <template #formHeader>
        <h3>Registeration Form</h3>
      </template>
      <template #formInputs>
        <input type="text" placeholder="Enter your name" />
        <input type="password" placeholder="Enter your password" />
      </template>
      <template #formActions>
        <input type="submit" value="submit" />
      </template>
    </the-form>
    <div class="products">
      <ul>
        <li v-for="product in products" :key="product.id">
          <p>title is: {{ product.title }}</p>
          <p>brand is: {{ product.brand }}</p>
          <p>category is: {{ product.category }}</p>
          <p>Description is: {{ product.description }}</p>
          <p>price is: {{ product.price }}</p>
          <p>rating is: {{ product.rating }}</p>
          <p>stock is: {{ product.stock }}</p>
          <img :src="product.thumbnail" alt="" width="100px" />
          <hr />
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
import TheContent from '@/components/MyContent.vue'
import TheForm from '@/components/FormContent.vue'
import stMixin from '@/mixins/stMixin.js'
export default {
  mixins: [stMixin],
  data(){
    return {
      students: ['Ahmed', 'Sami', 'Mohammed', 'Ali'],
      active: true,
    }
  },
   name: 'MyNav',
  components: {
    TheForm,
    TheContent,
  },
  methods: {
    changeState() {
      this.active = !this.active
    },
    changeActiveWithParameter(a) {
      this.active = a
    },
  },
}
</script>

<style lang="scss">
body {
  text-align: center;
}
.main {
  h1 {
    text-align: center;
  }
}
</style>
