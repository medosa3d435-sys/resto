import { createStore } from 'vuex'
import * as actions from './actions'
import state from './state'
import * as mutations from './mutations'
import * as getters from './getters'

const store = createStore({
    actions,
    mutations, getters, state
})
export default store