import Vue from 'vue'

Vue.filter('price-break', value => {
  if (value === null || value === undefined || value === '' || value === 0) {
    return '0.00'
  }
  const numericValue = Number(String(value).replace(/[\s,]/g, ''))
  if (Number.isNaN(numericValue)) {
    return String(value)
  }
  const fixed = numericValue.toFixed(2)
  const [intPart, decPart] = fixed.split('.')
  const formattedInt = intPart.replace(/(\d)(?=(\d{3})+$)/g, '$1 ')
  return `${formattedInt}.${decPart}`
})
