<template>
    <div class="main-form">
  <form action="">
    <slot name="formHeader"></slot>
    <slot name="formInputs"></slot>
    <slot name="formActions"></slot>
  </form>
  </div>
</template>

<style scoped>
    .main-form{
        text-align: center;
    }
    form input {
        display: block;
    }
    
</style>
