<template>
    <div class="prov-inj">
        <h3>This is provide inject practice</h3>
        <h3>Name is: {{ name }}</h3>
        <h3>{{ fun_passing() }}</h3>
    </div>
</template>

<script>
export default {
    // props: ['name'],
    inject: ['name','fun_passing'],
}

</script>