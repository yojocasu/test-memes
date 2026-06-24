<template>
  <div class="container">
    <ListMemes />
  </div>
</template>

<script>
import {useStore} from 'vuex'
import ListMemes from './components/ListMemes.vue'
export default {
  name: 'App',
  components:{
    ListMemes,
  },
   setup(){
     const store = useStore();
     return {
       ...store.state
     }
   }
}
</script>

<style>
</style>
