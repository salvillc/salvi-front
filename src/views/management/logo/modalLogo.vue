<template>
  <v-dialog
    :value="dialog"
    :fullscreen="$store.getters['params/mobileView']"
    persistent
    max-width="760px"
    @input="onDialogInput"
  >
    <template v-slot:activator="{ on }">
      <button
        v-show="$root.rbac.managementProductView"
        class="button button__yellow"
        v-on="on"
        @click="openCreateDialog"
      >
        Додати логотип
      </button>
    </template>
    <v-card class="logo-modal">
      <v-card-title>
        <span class="headline">
          {{ update ? "Редагування святкового лого" : "Додавання святкових лого" }}
        </span>
        <v-spacer />
        <v-btn flat icon @click="cancel">
          <v-icon>close</v-icon>
        </v-btn>
      </v-card-title>

      <v-container grid-list-md class="logo-modal__body">
        <v-alert v-if="globalError" :value="true" type="error" class="mb-3">
          {{ globalError }}
        </v-alert>

        <div
          v-for="(row, index) in rows"
          :key="index"
          class="logo-modal__row"
        >
          <div class="logo-modal__row-header">
            <span class="logo-modal__row-title">
              {{ update ? "Параметри логотипу" : `Логотип #${index + 1}` }}
            </span>
            <v-btn
              v-if="!update && rows.length > 1"
              flat
              icon
              small
              color="error"
              title="Прибрати зі списку"
              @click="removeRow(index)"
            >
              <v-icon small>delete</v-icon>
            </v-btn>
          </div>

          <v-layout wrap>
            <v-flex xs12 sm6 class="input-box">
              <label>Назва *</label>
              <input
                v-model="row.name"
                type="text"
                class="input-default"
                placeholder="Наприклад: Новий рік 2027"
              />
              <div class="error__box">
                <span>{{ row.errors.name }}</span>
              </div>
            </v-flex>

            <v-flex xs12 sm6 class="input-box">
              <label>Період відображення *</label>
              <el-date-picker
                v-model="row.dateRange"
                popper-class="rangePickerDrop"
                format="dd.MM.yyyy"
                value-format="yyyy-MM-dd"
                type="daterange"
                align="center"
                unlink-panels
                range-separator="по"
                start-placeholder="Дата з"
                end-placeholder="Дата по"
                :picker-options="getPickerOptions(index)"
                class="logo-modal__datepicker"
              />
              <div class="error__box">
                <span>{{ row.errors.date_from || row.errors.date_to }}</span>
              </div>
            </v-flex>

            <v-flex xs12 sm8 class="input-box">
              <label>Картинка логотипу *</label>
              <input
                :id="`logo-file-${index}`"
                ref="imageInputs"
                type="file"
                accept="image/png,image/jpeg,image/gif,image/svg+xml,image/webp"
                class="input-download"
                @change="onImageChange($event, index)"
              />
              <div class="logo-modal__upload-row">
                <label
                  :for="`logo-file-${index}`"
                  class="input-download-button"
                >
                  {{ row.imgPreview ? "Змінити картинку" : "Завантажити картинку" }}
                </label>
                <button
                  v-if="row.imgPreview && (!update || row.img)"
                  type="button"
                  class="logo-modal__clear-img"
                  @click="clearRowImage(index)"
                >
                  Прибрати
                </button>
              </div>
              <div v-if="row.imgPreview" class="logo-modal__preview-wrap">
                <div class="logo-modal__preview-box">
                  <img :src="row.imgPreview" alt="Прев'ю" class="logo-modal__preview-img" />
                </div>
              </div>
              <div class="error__box">
                <span>{{ row.errors.img }}</span>
              </div>
            </v-flex>

            <v-flex xs12 sm4 class="input-box logo-modal__active-col">
              <v-checkbox
                v-model="row.active"
                label="Активний"
                color="#269447"
              />
            </v-flex>
          </v-layout>
        </div>

        <div v-if="!update" class="logo-modal__add-more">
          <v-btn flat color="#269447" @click="addRow">
            <v-icon left>add_circle_outline</v-icon>
            Додати ще логотип
          </v-btn>
        </div>
      </v-container>

      <v-card-actions>
        <v-spacer />
        <button class="button button__blue" type="button" @click="cancel">
          Скасувати
        </button>
        <button
          class="button button__yellow"
          type="button"
          :disabled="saving"
          @click="submit"
        >
          {{ saving ? "Збереження..." : update ? "Застосувати" : "Зберегти" }}
        </button>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script>
const createEmptyRow = () => ({
  id: null,
  name: "",
  dateRange: null,
  active: true,
  img: null,
  imgPreview: null,
  originalImgUrl: null,
  errors: {}
})

export default {
  name: "ModalLogo",
  props: {
    dialog: {
      type: Boolean,
      default: false
    },
    update: {
      type: Boolean,
      default: false
    },
    editLogo: {
      type: Object,
      default: null
    },
    existingLogos: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      rows: [createEmptyRow()],
      saving: false,
      globalError: ""
    }
  },
  watch: {
    dialog(val) {
      if (val) {
        this.initForm()
      }
    }
  },
  methods: {
    initForm() {
      this.globalError = ""
      this.saving = false
      if (this.update && this.editLogo) {
        this.rows = [
          {
            id: this.editLogo.id,
            name: this.editLogo.name || "",
            dateRange:
              this.editLogo.date_from && this.editLogo.date_to
                ? [this.editLogo.date_from, this.editLogo.date_to]
                : null,
            active: Number(this.editLogo.active) === 1,
            img: null,
            imgPreview: this.editLogo.img_url || null,
            originalImgUrl: this.editLogo.img_url || null,
            errors: {}
          }
        ]
      } else {
        this.rows = [createEmptyRow()]
      }
      this.resetFileInputs()
    },
    resetFileInputs() {
      this.$nextTick(() => {
        const inputs = this.$refs.imageInputs
        if (Array.isArray(inputs)) {
          inputs.forEach(input => {
            if (input) input.value = ""
          })
        } else if (inputs) {
          inputs.value = ""
        }
      })
    },
    openCreateDialog() {
      this.$emit("openCreate")
    },
    onDialogInput(val) {
      if (!val) {
        this.cancel()
      }
    },
    addRow() {
      this.rows.push(createEmptyRow())
    },
    removeRow(index) {
      this.rows.splice(index, 1)
    },
    onImageChange(event, index) {
      const file = event.target.files && event.target.files[0]
      if (!file) return

      const row = this.rows[index]
      if (!file.type.startsWith("image/")) {
        this.$set(row.errors, "img", "Допускаються лише файли зображень.")
        return
      }
      if (file.size > 5 * 1024 * 1024) {
        this.$set(row.errors, "img", "Розмір файлу не повинен перевищувати 5 МБ.")
        return
      }

      this.$set(row.errors, "img", "")
      row.img = file

      const reader = new FileReader()
      reader.onload = e => {
        row.imgPreview = e.target.result
      }
      reader.readAsDataURL(file)
    },
    clearRowImage(index) {
      const row = this.rows[index]
      row.img = null
      row.imgPreview = this.update ? row.originalImgUrl : null
      const inputs = this.$refs.imageInputs
      if (Array.isArray(inputs) && inputs[index]) {
        inputs[index].value = ""
      }
    },
    formatDate(dateStr) {
      if (!dateStr) return ""
      const parts = String(dateStr).split("-")
      return parts.length === 3 ? `${parts[2]}.${parts[1]}.${parts[0]}` : dateStr
    },
    formatLocalDate(dateObj) {
      const y = dateObj.getFullYear()
      const m = String(dateObj.getMonth() + 1).padStart(2, "0")
      const d = String(dateObj.getDate()).padStart(2, "0")
      return `${y}-${m}-${d}`
    },
    getOccupiedRanges(currentRowIndex) {
      const currentId = this.rows[currentRowIndex]
        ? this.rows[currentRowIndex].id
        : null
      const ranges = []

      this.existingLogos.forEach(item => {
        if (
          Number(item.active) === 1 &&
          item.id !== currentId &&
          item.date_from &&
          item.date_to
        ) {
          ranges.push({
            label: item.name,
            from: item.date_from,
            to: item.date_to
          })
        }
      })

      this.rows.forEach((other, idx) => {
        if (
          idx !== currentRowIndex &&
          other.active &&
          Array.isArray(other.dateRange) &&
          other.dateRange.length === 2
        ) {
          ranges.push({
            label: other.name || `Логотип #${idx + 1}`,
            from: other.dateRange[0],
            to: other.dateRange[1]
          })
        }
      })

      return ranges
    },
    getPickerOptions(rowIndex) {
      return {
        firstDayOfWeek: 1,
        disabledDate: date => {
          const currentRow = this.rows[rowIndex]
          if (!currentRow || !currentRow.active) {
            return false
          }
          const formatted = this.formatLocalDate(date)
          const occupied = this.getOccupiedRanges(rowIndex)
          return occupied.some(
            range => formatted >= range.from && formatted <= range.to
          )
        }
      }
    },
    validateClient() {
      let valid = true
      this.globalError = ""

      this.rows.forEach((row, index) => {
        const errors = {}
        if (!row.name || !row.name.trim()) {
          errors.name = "Введіть назву."
          valid = false
        }

        if (!Array.isArray(row.dateRange) || row.dateRange.length !== 2) {
          errors.date_from = "Оберіть період відображення."
          valid = false
        } else if (row.dateRange[0] > row.dateRange[1]) {
          errors.date_to = "Дата завершення не може бути раніше дати початку."
          valid = false
        } else if (row.active) {
          const from = row.dateRange[0]
          const to = row.dateRange[1]
          const conflict = this.getOccupiedRanges(index).find(
            range => range.from <= to && range.to >= from
          )
          if (conflict) {
            errors.date_from = `Період перетинається з "${conflict.label}" (${this.formatDate(conflict.from)} — ${this.formatDate(conflict.to)}).`
            valid = false
          }
        }

        if (!this.update && !row.img) {
          errors.img = "Оберіть файл зображення."
          valid = false
        }

        this.$set(row, "errors", errors)
      })

      return valid
    },
    submit() {
      if (this.saving) return
      if (!this.validateClient()) return

      this.saving = true
      this.globalError = ""

      if (this.update) {
        this.submitUpdate()
      } else {
        this.submitBatchCreate()
      }
    },
    submitUpdate() {
      const row = this.rows[0]
      const formData = new FormData()
      formData.append("id", row.id)
      formData.append("name", row.name.trim())
      formData.append("date_from", row.dateRange[0])
      formData.append("date_to", row.dateRange[1])
      formData.append("active", row.active ? 1 : 0)
      if (row.img) {
        formData.append("img", row.img)
      }

      this.$api
        .post("/logo/update", formData)
        .then(response => {
          this.saving = false
          if (response.data && response.data.success) {
            this.$emit("saved", response.data.message || "Логотип оновлено.")
            this.cancel()
          } else {
            this.applySingleErrors(response.data)
          }
        })
        .catch(() => {
          this.saving = false
          this.globalError = "Сталася помилка при збереженні логотипу."
        })
    },
    submitBatchCreate() {
      const formData = new FormData()
      const items = this.rows.map(row => ({
        name: row.name.trim(),
        date_from: row.dateRange[0],
        date_to: row.dateRange[1],
        active: row.active ? 1 : 0
      }))
      formData.append("items", JSON.stringify(items))
      this.rows.forEach((row, index) => {
        if (row.img) {
          formData.append(`img_${index}`, row.img)
        }
      })

      this.$api
        .post("/logo/create-batch", formData)
        .then(response => {
          this.saving = false
          if (response.data && response.data.success) {
            this.$emit("saved", response.data.message || "Логотипи збережено.")
            this.cancel()
          } else {
            this.applyBatchErrors(response.data)
          }
        })
        .catch(() => {
          this.saving = false
          this.globalError = "Сталася помилка при завантаженні логотипів."
        })
    },
    applySingleErrors(data) {
      if (data && Array.isArray(data.errors)) {
        const errors = {}
        data.errors.forEach(item => {
          errors[item.field] = item.message
        })
        this.$set(this.rows[0], "errors", errors)
      }
      this.globalError =
        (data && data.message) || "Не вдалося зберегти логотип."
    },
    applyBatchErrors(data) {
      if (data && data.item_errors) {
        Object.keys(data.item_errors).forEach(key => {
          const idx = Number(key)
          if (this.rows[idx]) {
            this.$set(this.rows[idx], "errors", data.item_errors[key])
          }
        })
      }
      this.globalError =
        (data && data.message) || "Перевірте заповнені дані."
    },
    cancel() {
      this.$emit("close")
    }
  }
}
</script>

<style lang="scss" scoped>
.logo-modal__body {
  max-height: 70vh;
  overflow-y: auto;
}

.logo-modal__row {
  border: 1px solid #e8ecfa;
  border-radius: 6px;
  padding: 14px;
  margin-bottom: 14px;
  background: #fafbfe;
}

.logo-modal__row-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
}

.logo-modal__row-title {
  font-weight: 600;
  color: #3d4465;
  font-size: 14px;
}

.logo-modal__datepicker {
  width: 100% !important;
}

.logo-modal__upload-row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 4px;
}

.logo-modal__clear-img {
  color: #f24949;
  font-size: 13px;
  cursor: pointer;
  background: transparent;
  border: none;
}

.logo-modal__preview-wrap {
  display: flex;
  gap: 12px;
  margin-top: 10px;
  flex-wrap: wrap;
}

.logo-modal__preview-box {
  padding: 10px 14px;
  border-radius: 4px;
  border: 1px solid #d5dae8;
  background: repeating-conic-gradient(#cfd5e3 0% 25%, #e5e8f0 0% 50%) 50% / 12px 12px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 140px;
  min-height: 54px;
}

.logo-modal__preview-img {
  max-width: 150px;
  max-height: 44px;
  object-fit: contain;
}

.logo-modal__active-col {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  padding-top: 18px !important;
}

.logo-modal__add-more {
  display: flex;
  justify-content: flex-start;
}

.input-download {
  visibility: hidden;
  width: 0;
  height: 0;
  position: absolute;
}

.input-download-button {
  width: fit-content;
  padding: 8px 16px;
  color: #5578eb !important;
  border: #5578eb 1px solid;
  border-radius: 5px;
  cursor: pointer;
  margin-bottom: 0 !important;
}
</style>
