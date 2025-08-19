<template>
  <div class="row">
    <div class="row-item">Date</div>
    <div class="row-item">Type</div>
    <div class="row-item">Auth Amount</div>
    <div class="row-item">Settled Amount</div>
    <div class="row-item">Card Surcharge</div>
    <div class="row-item">Difference</div>
    <div class="row-item">Invoice</div>
    <div class="row-item">User</div>
  </div>
</template>
<style scoped>
.row {
  display: flex;
  justify-content: space-around;
  font-weight: bold;
  border-bottom: 2px solid #ccc;
}

.row-item {
  min-width: 12%;
}
</style>
