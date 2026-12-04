<template>
  <div class="breadcrumbCatalog">
    <div class="breadcrumbCatalog__list">
      <span v-if="specialBread">{{ specialBread }}</span>
      <span v-else-if="!categoryData || !categoryData.breadcrumbs">Каталог</span>
      <span
        v-for="(item, index) in categoryData.breadcrumbs"
        v-else
        :key="index"
        class="breadcrumbCatalog__item"
      >
        <router-link
          v-if="index + 1 !== categoryData.breadcrumbs.length"
          :to="item.link"
        >
          {{ item.name }}
        </router-link>
        <span v-else class="breadcrumbCatalog__current">{{ item.name }}</span>

        <svg
          v-if="index + 1 !== categoryData.breadcrumbs.length"
          width="6"
          height="8"
          viewBox="0 0 6 8"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M2.41494 3.82845L0.293045 1.70731C-0.0974997 1.3169 -0.0975876 0.68375 0.29275 0.293137C0.683233 -0.0976231 1.31667 -0.0978158 1.70729 0.292806L5.24294 3.82845L1.70729 7.36409C1.31667 7.75471 0.683233 7.75452 0.29275 7.36376C-0.0975876 6.97315 -0.0975004 6.34 0.293044 5.94959L2.41494 3.82845Z"
            fill="#269447"
          />
        </svg>
      </span>
    </div>

    <div class="breadcrumbCatalog__mobile">
      <router-link
        v-if="parentBreadcrumb"
        :to="parentBreadcrumb.link"
        class="breadcrumbCatalog__back"
      >
        &#8249; Назад
      </router-link>
      <router-link
        v-else-if="specialBread"
        to="/catalog"
        class="breadcrumbCatalog__back"
      >
        &#8249; Назад
      </router-link>
      <span v-else class="breadcrumbCatalog__current">Каталог</span>
    </div>
  </div>
</template>

<script>
export default {
  name: 'BreadcrumbCatalog',
  props: {
    specialBread: {
      type: String,
      default: null
    },
    categoryData: {
      type: [Object, Array],
      default: null
    }
  },
  computed: {
    parentBreadcrumb() {
      const breadcrumbs = this.categoryData && this.categoryData.breadcrumbs
      if (Array.isArray(breadcrumbs) && breadcrumbs.length > 1) {
        return breadcrumbs[breadcrumbs.length - 2]
      }
      return null
    }
  }
}
</script>
