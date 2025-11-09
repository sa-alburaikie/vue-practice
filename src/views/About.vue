<template>
  <div class="main" v-container-width="80">
    <h2>This is about page</h2>
    <h3>Author: Alburaikie</h3>
    <content :students="students" />
    <p v-maxSize="20" v-changeColor="'red'">
      This is a simple practice app developed by alburaikie during his journey of mastering full
      stack frameworks and especially vue.js here
    </p>
  </div>
</template>

<script>
import content from '@/components/MyContent.vue'
export default {
  components: {
    content,
  },
  data() {
    return {
      students: ['Salem', 'Mohanned', 'salem', 'Hashed'],
    }
  },
  directives: {
    containerWidth(el, order) {
      el.style.maxWidth = order.value + '%';
      el.style.marginLeft = 'auto';
      el.style.marginRight = 'auto';
    },
  },
}
</script>

<style scoped lang="scss">
.main {
  margin-top: 10px;
  text-align: center;
  h2 {
    color: red;
  }
  h3 {
    color: green;
  }
  list-style: none;
}
</style>
