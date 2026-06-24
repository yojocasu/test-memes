import { createStore } from 'vuex'

export default createStore({
  state: {
    titleApp:"Memes",
    memes: []
  },
  getters: {
  },
  mutations: {
    setMemes(state,payload){
      state.memes = payload;
    }
  },
  actions: {
    async getMemes({commit}, params){
      try{
          const response = await fetch('https://api.imgflip.com/get_memes');
          const result = await response.json();
          //console.log(params);
          if(!params?.total)
            commit('setMemes',result.data.memes );
          else
            commit('setMemes',result.data.memes.slice(0, params.total) );
      }catch(e){
        console.log(e);
      }
    }
  },
  modules: {
  }
})
