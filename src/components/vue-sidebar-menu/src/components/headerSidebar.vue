<template>
  <div>
    <button
      v-if="
        $root.rbac.viewCatalog &&
          $store.getters['user/currentUser'].company_id !== 0
      "
      class="button__category"
      @click="openCategory"
    >
      Каталог Товарів
      <v-icon>folder</v-icon>
    </button>
    <settingCompany
      class="settingCompany__mobile"
      :notification="notification"
    />
    <div class="head">
      <transition name="logo">
        <a href="/catalog/" v-if="!isCollapsed && !hoverMenu" class="logo">
          <SalviLogo color="#fff" max-width="180px" max-height="36px" />
        </a>
      </transition>
      <transition name="logo-btn">
        <v-btn v-if="!hoverMenu" icon flat @click.prevent="$emit('onFull')">
          <i class="line__menu"></i>
          <i class="line__menu"></i>
          <i class="line__menu"></i>
          <i class="line__menu"></i>
          <i class="line__menu"></i>
          <i class="material-icons close__menu__icon">arrow_back</i>
          <i class="material-icons close__menu__icon close__menu__icon__mobile">
            close
          </i>
        </v-btn>
      </transition>
    </div>
    <search />
  </div>
</template>

<script>
import search from "@/components/search-LK.vue"
import settingCompany from "@/components/setting-company.vue"
import SalviLogo from "@/components/SalviLogo.vue"
import { mapActions } from "vuex"
export default {
  name: "HeaderSidebar",
  components: {
    search,
    settingCompany,
    SalviLogo
  },
  props: {
    isCollapsed: {
      type: Boolean
    },
    notification: {
      type: Boolean
    },
    hoverMenu: {
      type: Boolean
    }
  },
  methods: {
    ...mapActions("params", ["setCollaps"]),
    openCategory() {
      this.setCollaps({
        ctx: false
      })
      this.$store.dispatch("category/setModalCategory", { ctx: true })
    }
  }
}
</script>

<style>
.logo-enter-active,
.logo-leave-active,
.logo-move {
  transition: 0.3s linear;
  transition-property: opacity, transform;
}

.logo-enter {
  transition: 0.3s;
  opacity: 0;
}

.logo-enter-to {
  opacity: 1;
  transition: 0.3s linear;
}

.logo-leave-active {
}

.logo-leave-to {
  opacity: 0;
  width: 0px;
  transform-origin: center top;
}

.logo-btn-enter-active,
.logo-btn-leave-active,
.logo-btn-move {
  transition: 1s linear !important;
  transition-property: opacity, transform;
}

.logo-btn-enter {
  transition: 1s !important;
  opacity: 0;
}

.logo-btn-enter-to {
  opacity: 1;
  transition: 1s linear !important;
}

.logo-btn-leave-active {
  transition: 0.3s !important;
  opacity: 0;
}

.logo-btn-leave-to {
  opacity: 0;
  transition: 0s !important;
  transform-origin: center top;
}
</style>
