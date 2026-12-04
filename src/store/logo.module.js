import ApiService from "../services/api.service"

let pendingFetch = null

const state = {
  activeLogo: null,
  loaded: false
}

const getters = {
  activeLogo: state => state.activeLogo,
  logoLoaded: state => state.loaded
}

const actions = {
  fetchActiveLogo({ commit, state }, force = false) {
    if (state.loaded && !force) {
      return Promise.resolve(state.activeLogo)
    }
    if (pendingFetch && !force) {
      return pendingFetch
    }

    pendingFetch = ApiService.get("/logo/current")
      .then(response => {
        const logo =
          response && response.data && response.data.success
            ? response.data.logo || null
            : null
        commit("setActiveLogo", logo)
        return logo
      })
      .catch(() => {
        commit("setActiveLogo", null)
        return null
      })
      .finally(() => {
        pendingFetch = null
      })

    return pendingFetch
  },
  refreshActiveLogo({ dispatch }) {
    return dispatch("fetchActiveLogo", true)
  }
}

const mutations = {
  setActiveLogo(state, logo) {
    state.activeLogo = logo
    state.loaded = true
  }
}

export default {
  namespaced: true,
  state,
  getters,
  actions,
  mutations
}
