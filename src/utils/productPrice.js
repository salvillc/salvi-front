export function getUnitPrice(item) {
  if (!item || item.deleted) {
    return null
  }
  const multiplicity = Number(item.multiplicity)
  if (!Number.isFinite(multiplicity) || multiplicity <= 1) {
    return null
  }
  const unitName =
    item.unit && item.unit.name
      ? String(item.unit.name)
          .trim()
          .toLowerCase()
      : ''
  if (!unitName || unitName === 'шт' || unitName === 'шт.') {
    return null
  }
  const numericPrice = parseFloat(String(item.price).replace(/[\s,]/g, ''))
  if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
    return null
  }
  return (numericPrice / multiplicity).toFixed(2)
}
