<template>
  <div class="my-content">
    <ul>
      <li v-for="(student, i) in students" :key="i">{{ student }}</li>
    </ul>
    <button @click="$emit('changeActive')">change state</button>
    <P>active is: {{ active }}</P>
    <button @click="$emit('change',false)">change state to false</button>
    <p>active is: {{ active }}</p>
    <br>
    <hr></hr>
    <hr></hr>
    <br>
  </div>
</template> 

<script>
export default {
//   props: ['students'],
    props: {
        students: {
            type: Array,
            required: true,
        },
         active: {
            type: Boolean,
        }
    },
    emits: ['changeActive','change'],
    methods: {
      // changeActive(){
      //   this.$emit('updateActive');
      // },
      // changeActiveWithParameter(){
      //   this.$emit('change',false);
      // }
    }
  // data(){
  //     return {
  //         students: ['Ahmed','Sami','Mohammed','Mostafa'],
  //     }
  // }
}
</script>

<style scoped>
.my-content {
  text-align: center;
}
ul {
  list-style: none;
  gap: 15px;
}
ul li {
  display: inline;
  margin-right: 10px;
}
</style>
