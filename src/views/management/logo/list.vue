<template>
  <div class="section__content">
    <div class="section__content__head">
      <div class="caption">Управління логотипами</div>
      <modalLogo
        :dialog="dialog"
        :update="update"
        :edit-logo="editLogo"
        :existing-logos="dataTable"
        @openCreate="openCreate"
        @close="closeDialog"
        @saved="onSaved"
      />
    </div>

    <div class="logo-current-card">
      <div class="logo-current-card__info">
        <div class="logo-current-card__title">
          Поточний логотип на сайті ({{ formatDate(today) }})
        </div>
        <div v-if="currentActiveLogo" class="logo-current-card__desc">
          Активний святковий логотип:
          <b>{{ currentActiveLogo.name }}</b>
          ({{ formatDate(currentActiveLogo.date_from) }} —
          {{ formatDate(currentActiveLogo.date_to) }})
        </div>
        <div v-else class="logo-current-card__desc">
          На сьогодні активного святкового логотипу немає — відображається
          стандартне лого <b>SALVI</b>.
        </div>
      </div>
    </div>

    <v-data-table
      :headers="headers"
      :items="dataTable"
      :loading="loading"
      hide-actions
      class="table__tamplate-2 theme--light table__users trPointer"
      no-data-text="Немає завантажених святкових логотипів"
    >
      <template v-slot:items="props">
        <tr @click="editItem(props.item)">
          <td class="icon">
            <div>
              <v-tooltip z-index="101" right>
                <v-icon
                  v-if="Number(props.item.active) === 1"
                  slot="activator"
                  style="color: white; background-color: #19B200;"
                >
                  done
                </v-icon>
                <v-icon
                  v-else
                  slot="activator"
                  style="color: white; background-color: #F24949;"
                >
                  priority_high
                </v-icon>
                <span v-if="Number(props.item.active) === 1">Активний</span>
                <span v-else>Не активний</span>
              </v-tooltip>
            </div>
          </td>
          <td>
            <div class="logo-table-preview">
              <img
                :src="props.item.img_url"
                :alt="props.item.name"
                class="logo-table-preview__img"
              />
            </div>
          </td>
          <td>
            <span>{{ props.item.name }}</span>
            <span v-if="props.item.is_current" class="logo-current-badge">
              Зараз на сайті
            </span>
          </td>
          <td>
            {{ formatDate(props.item.date_from) }} —
            {{ formatDate(props.item.date_to) }}
          </td>
          <td @click.stop>
            <v-switch
              :input-value="Number(props.item.active) === 1"
              color="#269447"
              hide-details
              class="ma-0 pa-0"
              @change="toggleActive(props.item)"
            />
          </td>
          <td class="justify-center action__td" @click.stop>
            <v-menu
              offset-x
              bottom
              nudge-bottom="40"
              nudge-left="-40"
              left
              content-class="action__td__drop"
            >
              <v-btn slot="activator" icon>
                <v-icon>more_horiz</v-icon>
              </v-btn>
              <v-list v-hide-empty>
                <span>Дії</span>
                <v-list-tile v-show="$root.rbac.managementProductView">
                  <v-list-tile-title @click="editItem(props.item)">
                    Редагувати
                  </v-list-tile-title>
                </v-list-tile>
                <v-list-tile v-show="$root.rbac.managementProductView">
                  <v-list-tile-title @click="removeDialogOpen(props.item)">
                    Видалити
                  </v-list-tile-title>
                </v-list-tile>
              </v-list>
            </v-menu>
          </td>
        </tr>
      </template>
    </v-data-table>

    <v-dialog v-model="dialogDelete" max-width="400px">
      <v-card>
        <v-card-title class="headline">Видалити логотип?</v-card-title>
        <v-card-text>
          Ви впевнені, що хочете видалити логотип
          <b v-if="deleteTarget">"{{ deleteTarget.name }}"</b>?
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <button class="button button__blue" @click="dialogDelete = false">
            Скасувати
          </button>
          <button class="button button__yellow" @click="confirmDelete">
            Підтвердити
          </button>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
import modalLogo from "./modalLogo"

export default {
  name: "ManagementLogos",
  components: {
    modalLogo
  },
  data: () => ({
    loading: false,
    today: "",
    headers: [
      { text: "", value: "icon", sortable: false, class: "icon" },
      { text: "Зображення", value: "img_url", sortable: false },
      { text: "Назва", value: "name", align: "left", sortable: false },
      { text: "Період активності", value: "date_from", sortable: false },
      { text: "Активний", value: "active", sortable: false },
      { text: "", value: "actions", sortable: false }
    ],
    dataTable: [],
    dialog: false,
    update: false,
    editLogo: null,
    dialogDelete: false,
    deleteTarget: null
  }),
  computed: {
    currentActiveLogo() {
      return this.dataTable.find(item => item.is_current) || null
    }
  },
  watch: {
    loading(val) {
      this.$loadingBus.$emit("loading", val)
    }
  },
  created() {
    this.getDataFromApi()
  },
  methods: {
    formatDate(dateStr) {
      if (!dateStr) return ""
      const parts = String(dateStr).split("-")
      return parts.length === 3 ? `${parts[2]}.${parts[1]}.${parts[0]}` : dateStr
    },
    getDataFromApi() {
      this.loading = true
      this.$api
        .get("/logo/index")
        .then(response => {
          if (response.data && response.data.success) {
            this.dataTable = response.data.logos || []
            this.today = response.data.today || ""
          }
          this.loading = false
        })
        .catch(() => {
          this.loading = false
        })
    },
    openCreate() {
      this.editLogo = null
      this.update = false
      this.dialog = true
    },
    editItem(item) {
      this.editLogo = Object.assign({}, item)
      this.update = true
      this.dialog = true
    },
    closeDialog() {
      this.dialog = false
      this.update = false
      this.editLogo = null
    },
    onSaved(message) {
      this.getDataFromApi()
      this.$store.dispatch("logo/refreshActiveLogo")
      this.$loadingBus.$emit("snackbar", {
        title: message || "Збережено",
        color: "success"
      })
    },
    toggleActive(item) {
      this.$api
        .post("/logo/toggle-active", { id: item.id })
        .then(response => {
          if (response.data && response.data.success) {
            this.getDataFromApi()
            this.$store.dispatch("logo/refreshActiveLogo")
            this.$loadingBus.$emit("snackbar", {
              title: response.data.message || "Статус оновлено",
              color: "success"
            })
          } else {
            this.$loadingBus.$emit("snackbar", {
              title:
                (response.data && response.data.message) ||
                "Не вдалося змінити статус",
              color: "error"
            })
          }
        })
        .catch(() => {
          this.$loadingBus.$emit("snackbar", {
            title: "Помилка при зміні статусу",
            color: "error"
          })
        })
    },
    removeDialogOpen(item) {
      this.deleteTarget = item
      this.dialogDelete = true
    },
    confirmDelete() {
      if (!this.deleteTarget) return
      const id = this.deleteTarget.id
      this.$api
        .post("/logo/delete", { id })
        .then(response => {
          this.dialogDelete = false
          this.deleteTarget = null
          if (response.data && response.data.success) {
            this.getDataFromApi()
            this.$store.dispatch("logo/refreshActiveLogo")
            this.$loadingBus.$emit("snackbar", {
              title: response.data.message || "Логотип видалено",
              color: "success"
            })
          } else {
            this.$loadingBus.$emit("snackbar", {
              title:
                (response.data && response.data.message) ||
                "Не вдалося видалити логотип",
              color: "error"
            })
          }
        })
        .catch(() => {
          this.dialogDelete = false
          this.deleteTarget = null
        })
    }
  }
}
</script>

<style lang="scss" scoped>
.logo-current-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
  background: #ffffff;
  border: 1px solid #e8ecfa;
  border-radius: 6px;
  padding: 16px 20px;
  margin-bottom: 20px;
}

.logo-current-card__title {
  font-size: 15px;
  font-weight: 600;
  color: #3d4465;
  margin-bottom: 4px;
}

.logo-current-card__desc {
  font-size: 13px;
  color: #646c9a;
}

.logo-table-preview {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 6px 10px;
  border-radius: 4px;
  background: repeating-conic-gradient(#cfd5e3 0% 25%, #e5e8f0 0% 50%) 50% / 12px 12px;
  border: 1px solid #d5dae8;
}

.logo-table-preview__img {
  max-width: 120px;
  max-height: 36px;
  object-fit: contain;
  display: block;
}

.logo-current-badge {
  display: inline-block;
  margin-left: 8px;
  padding: 2px 8px;
  border-radius: 10px;
  background: #e6f6ec;
  color: #269447;
  font-size: 11px;
  font-weight: 600;
}
</style>
