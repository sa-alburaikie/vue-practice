<template>
  <MyForm />
</template>

<script>
import MyForm from '@/components/TheForm.vue'
export default {
  components: {
    MyForm,
  },
  mounted() {
    console.log(this.$router);
    console.log("###############################################3");
    console.log(this.$route)
  },
}
</script>
