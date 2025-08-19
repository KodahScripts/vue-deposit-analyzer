<template>
  <div class="row" :class="{ success: deposit.is225 }">
    <div class="row-item">{{ deposit.date }}</div>
    <div class="row-item">{{ deposit.transType }}</div>
    <div class="row-item">{{ deposit.authAmount }}</div>
    <div class="row-item">{{ deposit.settAmount }}</div>
    <div class="row-item">{{ deposit.cardSurCh }}</div>
    <div class="row-item">{{ deposit.diff }}</div>
    <div class="row-item">{{ deposit.invoice }}</div>
    <div class="row-item">{{ deposit.user }}</div>
  </div>
</template>
<script setup lang="ts">
import type { Deposit } from '@/stores/deposits'
defineProps<{
  deposit: Deposit
}>()
</script>
<style scoped>
.row {
  display: flex;
  justify-content: space-around;
}

.row-item {
  min-width: 12%;
}

.success {
  background-color: lightgreen;
}
</style>
