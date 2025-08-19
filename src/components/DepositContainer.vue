<template>
  <div class="container">
    <div>
      <p class="subtitle">AMEX</p>
      <div v-if="deposits.amex[title]"></div>
    </div>
    <div>
      <p class="subtitle">OTHER</p>
      <div v-if="deposits.other[title]"></div>
    </div>
  </div>
</template>
<script setup lang="ts">
defineProps({
  title: {
    type: String,
    required: true,
  },
  deposits: {
    type: Object,
    required: true,
  },
})
</script>
