<template>
  <div class="main_con">
    <h3>my name is: {{ fullName }}</h3>
    <hr style="margin: 20px 0" />
    <div class="products">
      <ul>
        <input type="text" v-model="search" />
        <li v-for="product in filterProducts" :key="product.id">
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
import stMixin from '@/mixins/stMixin'
export default {
  data() {
    return {
      firstName: 'Salem',
      lastName: 'Alburaikie',
      search: '',
    }
  },
  mixins: [stMixin],
  computed: {
    fullName() {
      return `${this.firstName} ${this.lastName}`
      // return this.firstName + " " + this.lastName;
    },
    // getExpensiveProducts(){
    //     return this.products.filter(product => product.price >= "10.0");
    // }
    filterProducts() {
      return this.products.filter((product) => product.title.match(this.search))
    },
  },
}
</script>
