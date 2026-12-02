<template>
  <div class="filter-group__body">
    <!-- radio-button -->
    <template v-if="displayType === 'radio-button'">
      <label class="filter-radio">
        <input
          type="radio"
          :name="radioName"
          :checked="selectedIds.length === 0"
          @change="clearGroup"
        />
        <span class="filter-radio__dot"></span>
        <span class="filter-checkbox__label">Усі</span>
      </label>
      <label v-for="val in visibleValues" :key="val.id" class="filter-radio">
        <input
          type="radio"
          :name="radioName"
          :checked="isChecked(val.id)"
          @change="selectSingle(val.id)"
        />
        <span class="filter-radio__dot"></span>
        <span class="filter-checkbox__label">{{ val.value }}</span>
        <span class="filter-checkbox__count">{{ val.count }}</span>
      </label>
      <button
        v-if="hasMore"
        type="button"
        class="filter-group__more"
        @click="$emit('toggle-more', group.id)"
      >
        {{ expandedMore ? 'Згорнути' : 'Показати більше' }}
      </button>
    </template>

    <!-- tile -->
    <template v-else-if="displayType === 'tile'">
      <div class="filter-tiles">
        <button
          v-for="val in visibleValues"
          :key="val.id"
          type="button"
          :class="['filter-tile', isChecked(val.id) && 'active']"
          @click="$emit('toggle-value', group.id, val.id)"
        >
          <span>{{ val.value }}</span>
          <small>{{ val.count }}</small>
        </button>
      </div>
      <button
        v-if="hasMore"
        type="button"
        class="filter-group__more"
        @click="$emit('toggle-more', group.id)"
      >
        {{ expandedMore ? 'Згорнути' : 'Показати більше' }}
      </button>
    </template>

    <!-- select -->
    <template v-else-if="displayType === 'select'">
      <div class="filter-select-wrap">
        <select
          class="filter-select"
          :value="selectedIds[0] || ''"
          @change="onSelectChange($event.target.value)"
        >
          <option value="">Усі</option>
          <option v-for="val in group.values" :key="val.id" :value="String(val.id)">
            {{ val.value }} ({{ val.count }})
          </option>
        </select>
      </div>
    </template>

    <!-- toggle -->
    <template v-else-if="displayType === 'toggle'">
      <button
        v-for="val in group.values"
        :key="val.id"
        type="button"
        role="switch"
        :aria-checked="isChecked(val.id) ? 'true' : 'false'"
        :class="['filter-toggle', isChecked(val.id) && 'active']"
        @click="$emit('toggle-value', group.id, val.id)"
      >
        <span class="filter-toggle__label">{{ val.value }}</span>
        <span class="filter-checkbox__count">{{ val.count }}</span>
        <span class="filter-toggle__track"></span>
      </button>
    </template>

    <!-- slider -->
    <template v-else-if="displayType === 'slider' && numericMeta.valid">
      <div class="filter-range-info">
        від <b>{{ rangeFrom }}</b> до <b>{{ rangeTo }}</b>
      </div>
      <div class="filter-range-sliders">
        <input
          type="range"
          :min="numericMeta.min"
          :max="numericMeta.max"
          :step="numericMeta.step"
          :value="rangeFrom"
          @input="onRangeMinInput($event.target.value)"
          @change="applyNumericRange"
        />
        <input
          type="range"
          :min="numericMeta.min"
          :max="numericMeta.max"
          :step="numericMeta.step"
          :value="rangeTo"
          @input="onRangeMaxInput($event.target.value)"
          @change="applyNumericRange"
        />
      </div>
      <div class="filter-range-bounds">
        <span>{{ numericMeta.min }}</span>
        <span>{{ numericMeta.max }}</span>
      </div>
    </template>

    <!-- number-range -->
    <template v-else-if="displayType === 'number-range' && numericMeta.valid">
      <div class="filter-price__inputs">
        <input
          v-model="numFrom"
          type="number"
          class="filter-price__input"
          :min="numericMeta.min"
          :max="numericMeta.max"
          :placeholder="String(numericMeta.min)"
          @change="applyNumberInputs"
          @keyup.enter="applyNumberInputs"
        />
        <span class="filter-price__divider">—</span>
        <input
          v-model="numTo"
          type="number"
          class="filter-price__input"
          :min="numericMeta.min"
          :max="numericMeta.max"
          :placeholder="String(numericMeta.max)"
          @change="applyNumberInputs"
          @keyup.enter="applyNumberInputs"
        />
      </div>
    </template>

    <!-- checkbox (default, also fallback for non-numeric slider/number-range) -->
    <template v-else>
      <div v-if="group.values.length > 8" class="filter-search">
        <input
          v-model="searchQuery"
          type="search"
          class="filter-search__input"
          :placeholder="'Пошук: ' + String(group.name || '').toLowerCase()"
        />
      </div>
      <label v-for="val in visibleValues" :key="val.id" class="filter-checkbox">
        <input
          type="checkbox"
          :checked="isChecked(val.id)"
          @change="$emit('toggle-value', group.id, val.id)"
        />
        <span class="filter-checkbox__box"></span>
        <span class="filter-checkbox__label">{{ val.value }}</span>
        <span class="filter-checkbox__count">{{ val.count }}</span>
      </label>
      <button
        v-if="hasMore"
        type="button"
        class="filter-group__more"
        @click="$emit('toggle-more', group.id)"
      >
        {{ expandedMore ? 'Згорнути' : 'Показати більше' }}
      </button>
    </template>
  </div>
</template>

<script>
export default {
  name: "FilterGroupBody",
  props: {
    group: {
      type: Object,
      required: true
    },
    selectedIds: {
      type: Array,
      default: () => []
    },
    expandedMore: {
      type: Boolean,
      default: false
    },
    valuesLimit: {
      type: Number,
      default: 15
    },
    idPrefix: {
      type: String,
      default: "d"
    }
  },
  data() {
    return {
      searchQuery: "",
      rangeFrom: 0,
      rangeTo: 0,
      numFrom: "",
      numTo: ""
    }
  },
  computed: {
    displayType() {
      return this.group.display_type || "checkbox"
    },
    radioName() {
      return `fg-${this.idPrefix}-${this.group.id}`
    },
    filteredValues() {
      const values = Array.isArray(this.group.values) ? this.group.values : []
      const q = this.searchQuery.trim().toLowerCase()
      if (!q) {
        return values
      }
      return values.filter(v => String(v.value || "").toLowerCase().includes(q))
    },
    hasMore() {
      return !this.searchQuery.trim() && this.filteredValues.length > this.valuesLimit
    },
    visibleValues() {
      if (this.searchQuery.trim() || this.expandedMore || this.filteredValues.length <= this.valuesLimit) {
        return this.filteredValues
      }
      return this.filteredValues.slice(0, this.valuesLimit)
    },
    numericMeta() {
      const values = Array.isArray(this.group.values) ? this.group.values : []
      const items = []
      values.forEach(v => {
        const str = String(v.value || "").replace(",", ".")
        const match = str.match(/-?\d+(\.\d+)?/)
        if (match) {
          const num = parseFloat(match[0])
          if (Number.isFinite(num)) {
            items.push({ id: String(v.id), num })
          }
        }
      })
      if (items.length < 2) {
        return { valid: false, min: 0, max: 0, step: 1, items: [] }
      }
      const nums = items.map(i => i.num)
      const min = Math.min(...nums)
      const max = Math.max(...nums)
      if (min === max) {
        return { valid: false, min, max, step: 1, items }
      }
      const hasDecimals = nums.some(n => !Number.isInteger(n))
      return {
        valid: true,
        min,
        max,
        step: hasDecimals ? 0.1 : 1,
        items
      }
    }
  },
  watch: {
    selectedIds: {
      immediate: true,
      handler() {
        this.syncNumericState()
      }
    },
    numericMeta: {
      immediate: true,
      handler() {
        this.syncNumericState()
      }
    }
  },
  methods: {
    isChecked(valueId) {
      return this.selectedIds.includes(String(valueId))
    },
    clearGroup() {
      this.$emit("set-values", this.group.id, [])
    },
    selectSingle(valueId) {
      this.$emit("set-values", this.group.id, [String(valueId)])
    },
    onSelectChange(val) {
      if (!val) {
        this.clearGroup()
      } else {
        this.selectSingle(val)
      }
    },
    syncNumericState() {
      if (!this.numericMeta.valid) {
        return
      }
      const selectedSet = new Set(this.selectedIds.map(String))
      const selectedNums = this.numericMeta.items
        .filter(i => selectedSet.has(i.id))
        .map(i => i.num)

      if (selectedNums.length > 0) {
        this.rangeFrom = Math.min(...selectedNums)
        this.rangeTo = Math.max(...selectedNums)
        this.numFrom = String(this.rangeFrom)
        this.numTo = String(this.rangeTo)
      } else {
        this.rangeFrom = this.numericMeta.min
        this.rangeTo = this.numericMeta.max
        this.numFrom = ""
        this.numTo = ""
      }
    },
    onRangeMinInput(raw) {
      const val = parseFloat(raw)
      if (Number.isFinite(val)) {
        this.rangeFrom = Math.min(val, this.rangeTo)
      }
    },
    onRangeMaxInput(raw) {
      const val = parseFloat(raw)
      if (Number.isFinite(val)) {
        this.rangeTo = Math.max(val, this.rangeFrom)
      }
    },
    applyNumericRange() {
      if (!this.numericMeta.valid) {
        return
      }
      if (this.rangeFrom <= this.numericMeta.min && this.rangeTo >= this.numericMeta.max) {
        this.clearGroup()
        return
      }
      const matchedIds = this.numericMeta.items
        .filter(i => i.num >= this.rangeFrom && i.num <= this.rangeTo)
        .map(i => i.id)
      this.$emit("set-values", this.group.id, matchedIds)
    },
    applyNumberInputs() {
      if (!this.numericMeta.valid) {
        return
      }
      const hasFrom = this.numFrom !== "" && this.numFrom !== null
      const hasTo = this.numTo !== "" && this.numTo !== null
      if (!hasFrom && !hasTo) {
        this.clearGroup()
        return
      }
      const min = hasFrom ? parseFloat(this.numFrom) : -Infinity
      const max = hasTo ? parseFloat(this.numTo) : Infinity
      const matchedIds = this.numericMeta.items
        .filter(i => i.num >= min && i.num <= max)
        .map(i => i.id)
      this.$emit("set-values", this.group.id, matchedIds)
    }
  }
}
</script>

<style scoped>
.filter-group__body {
  margin-top: 10px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.filter-group__more {
  align-self: flex-start;
  padding: 2px 0 0;
  border: none;
  background: transparent;
  font-size: 13px;
  font-weight: 500;
  color: #2A8B1A;
  cursor: pointer;
  text-align: left;
}

.filter-group__more:hover {
  text-decoration: underline;
}

.filter-checkbox {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #565656;
  cursor: pointer;
}

.filter-checkbox input {
  display: none;
}

.filter-checkbox__box {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  border: 1px solid #BCBCBC;
  border-radius: 4px;
  position: relative;
}

.filter-checkbox input:checked + .filter-checkbox__box {
  background: #2A8B1A;
  border-color: #2A8B1A;
}

.filter-checkbox input:checked + .filter-checkbox__box::after {
  content: "";
  position: absolute;
  left: 4px;
  top: 1px;
  width: 5px;
  height: 9px;
  border: solid #fff;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}

.filter-checkbox__label {
  flex: 1 1 auto;
}

.filter-checkbox__count {
  color: #A4A4A5;
  font-size: 12px;
}

.filter-price__inputs {
  display: flex;
  align-items: center;
  gap: 8px;
}

.filter-price__input {
  width: 100%;
  min-width: 0;
  border: 1px solid #E3E3E3;
  border-radius: 5px;
  padding: 6px 8px;
  font-size: 13px;
}

.filter-price__divider {
  color: #A4A4A5;
}

.filter-search__input {
  width: 100%;
  border: 1px solid #E3E3E3;
  border-radius: 5px;
  padding: 5px 8px;
  font-size: 12px;
  outline: none;
}

.filter-search__input:focus {
  border-color: #2A8B1A;
}

.filter-radio {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #565656;
  cursor: pointer;
}

.filter-radio input {
  display: none;
}

.filter-radio__dot {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  border: 1px solid #BCBCBC;
  border-radius: 50%;
  position: relative;
}

.filter-radio input:checked + .filter-radio__dot {
  border-color: #2A8B1A;
}

.filter-radio input:checked + .filter-radio__dot::after {
  content: "";
  position: absolute;
  left: 3px;
  top: 3px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #2A8B1A;
}

.filter-tiles {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.filter-tile {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 5px 10px;
  border: 1px solid #E3E3E3;
  border-radius: 6px;
  background: #fff;
  font-size: 12px;
  color: #262447;
  cursor: pointer;
  transition: all 0.15s ease;
}

.filter-tile small {
  color: #A4A4A5;
  font-size: 11px;
}

.filter-tile.active {
  border-color: #2A8B1A;
  background: #EDF7EB;
  color: #2A8B1A;
  font-weight: 600;
}

.filter-tile.active small {
  color: #2A8B1A;
}

.filter-select {
  width: 100%;
  border: 1px solid #E3E3E3;
  border-radius: 5px;
  padding: 6px 8px;
  font-size: 13px;
  color: #262447;
  background: #fff;
  outline: none;
}

.filter-select:focus {
  border-color: #2A8B1A;
}

.filter-toggle {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 4px 0;
  border: none;
  background: transparent;
  font-size: 13px;
  color: #565656;
  cursor: pointer;
  text-align: left;
}

.filter-toggle__label {
  flex: 1 1 auto;
}

.filter-toggle__track {
  width: 32px;
  height: 18px;
  border-radius: 9px;
  background: #D5D5D5;
  position: relative;
  flex-shrink: 0;
  transition: background 0.15s ease;
}

.filter-toggle__track::after {
  content: "";
  position: absolute;
  top: 2px;
  left: 2px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #fff;
  transition: transform 0.15s ease;
}

.filter-toggle.active .filter-toggle__track {
  background: #2A8B1A;
}

.filter-toggle.active .filter-toggle__track::after {
  transform: translateX(14px);
}

.filter-range-info {
  font-size: 12px;
  color: #565656;
}

.filter-range-sliders {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.filter-range-sliders input[type="range"] {
  width: 100%;
  accent-color: #2A8B1A;
}

.filter-range-bounds {
  display: flex;
  justify-content: space-between;
  font-size: 11px;
  color: #A4A4A5;
}
</style>
