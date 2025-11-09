const stMixin = { 
    data() {
    return {
      products: [],
    }
  },
  methods: {
    async getProducts() {
      await fetch('https://dummyjson.com/products')
        .then((res) => res.json())
        // .then(data => console.log(data));
        .then((data) => (this.products = data.products))
    },
  },
  async mounted(){
   await this.getProducts();
  }
}

export default stMixin;
