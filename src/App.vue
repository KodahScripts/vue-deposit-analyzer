<template>
  <h3>Deposit Analyzer</h3>
  <div class="button-group">
    <UploadFile id="225" @file-data="handle225" @clear-data="clear225" />
    <UploadFile id="Deposits" @file-data="handleDeposits" @clear-data="clearDeposits" />
  </div>

  <div id="approvedContainer">
    <div>
      <p class="subtitle">AMEX</p>
      <div v-if="collection.amex.settled"></div>
    </div>
    <div>
      <p class="subtitle">OTHER</p>
      <div v-if="collection.other.settled"></div>
    </div>
  </div>

  <div id="settledContainer">
    <div>
      <p class="subtitle">AMEX</p>
      <div v-if="collection.amex.settled"></div>
    </div>
    <div>
      <p class="subtitle">OTHER</p>
      <div v-if="collection.other.settled"></div>
    </div>
  </div>

  <div v-if="allAmex">
    <h3>Amex</h3>
    <div v-if="allAmex.approved && allAmex.approved.length > 0">
      <br /><br />
      <h5>Approved</h5>
      <DepositHeader />
      <div v-for="(appr, ind) of allAmex.approved" :key="`amex-app-${ind}`">
        <DepositRow :deposit="appr" />
      </div>
    </div>
    <div v-if="allAmex.settled && allAmex.settled.length > 0">
      <br /><br />
      <h5>Settled</h5>
      <DepositHeader />
      <div v-for="(appr, ind) of allAmex.settled" :key="`amex-sett-${ind}`">
        <DepositRow :deposit="appr" />
      </div>
    </div>
  </div>
  <div v-if="allOther">
    <h3>Other</h3>
    <div v-if="allOther.approved && allOther.approved.length > 0">
      <br /><br />
      <h5>Approved</h5>
      <DepositHeader />
      <div v-for="(appr, ind) of allOther.approved" :key="`other-app-${ind}`">
        <DepositRow :deposit="appr" />
      </div>
    </div>
    <div v-if="allOther.settled && allOther.settled.length > 0">
      <br /><br />
      <h5>Settled</h5>
      <DepositHeader />
      <div v-for="(appr, ind) of allOther.settled" :key="`other-sett-${ind}`">
        <DepositRow :deposit="appr" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { Ref } from 'vue'
import { storeToRefs } from 'pinia'

import { useDepositStore } from './stores/deposits'

import UploadFile from './components/UploadFile.vue'
import DepositHeader from './components/DepositHeader.vue'
import DepositRow from './components/DepositRow.vue'

const depStore = useDepositStore()
const { allDeposits, allAmex, allOther, collection } = storeToRefs(depStore)

const reportData225: Ref<Array<string | number> | null> = ref(null)

function handle225(data: Array<string | number>[]) {
  reportData225.value = data.map((d) => d[0])
}

function clear225() {
  reportData225.value = null
}

function cleanAmount(amount: string): number {
  if (amount === '') return 0
  if (!amount.includes('$')) return 0

  const amt = amount.split('$').join()
  if (!amt || amt.length === 0) return 0

  return Number(amt.replace(/,/g, ''))
}

function handleDeposits(data: Array<string | number>[]) {
  allDeposits.value = data.map((d) => {
    const invoice = d[17].toLocaleString().length > 1 ? d[17] : d[18].toString().slice(-6)
    const authAmount = cleanAmount(String(d[14]))
    const settAmount = cleanAmount(String(d[15]))
    const cardSurCh = cleanAmount(String(d[16]))
    const diff = Number(settAmount - cardSurCh).toFixed(2)
    const is225 = reportData225.value?.includes(invoice)
    return {
      date: String(d[4]).split(' ')[0],
      transType: String(d[6]).split(' - ')[1],
      transState: d[7],
      cardBrand: d[8],
      authAmount,
      settAmount,
      cardSurCh,
      diff,
      invoice,
      user: d[21],
      is225,
    }
  })
}

function clearDeposits() {
  allDeposits.value = null
}
</script>

<style scoped>
.button-group {
  position: relative;
  top: 0;
  left: 0;
  width: 20%;
  display: flex;
  justify-content: space-evenly;
  margin: 2rem;
}
.deposit-row {
  display: flex;
  column-gap: 2rem;
}
</style>
