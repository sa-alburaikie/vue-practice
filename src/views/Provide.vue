<template>
  <div class="maincon">
    <!-- <ProvideInj name="Ahmed"/> -->
    <ProvideInj />
  </div>
</template>

<script>
import ProvideInj from '@/components/ProvideInject.vue'
export default {
  data() {
    return {
      name: 'Salem',
    }
  },
  components: {
    ProvideInj,
  },
  methods: {
    functionPassing(){
        return "This is from function";
    }
  },
  //   provide: {
  //     name: "Ahmed",
  //   }
  provide(){
    return {
        name: this.name,
        fun_passing: this.functionPassing,
    }
  }
}
</script>
