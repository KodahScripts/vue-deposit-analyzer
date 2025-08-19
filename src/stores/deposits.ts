import { ref, computed } from 'vue'
import type { Ref } from 'vue'
import { defineStore } from 'pinia'

export enum STORE {
  '0OW436' = 'Land Rover Tampa',
  '0OW445' = 'Porsche Tampa',
  '0OW581' = 'Volkswagen Tampa',
  '0WZ570' = 'BMW of Tampa',
}

export interface Deposits {
  [date: string]: {
    amex: DepositGroup
    visa: DepositGroup
  }
}

export interface DepositGroup {
  approved: Array<Deposit>
  settled: Array<Deposit>
}

export interface Deposit {
  date: string
  transType: string
  transState: string
  cardBrand: string
  authAmount: number
  settAmount: number
  cardSurCh: number
  diff: number
  invoice: string
  user: string
  is225: boolean
}

export const useDepositStore = defineStore('deposit', () => {
  const allDeposits: Ref<Deposit[] | null> = ref(null)

  const cleanDeposits = computed(() => {
    return allDeposits.value?.filter((dep) => dep.transState != 'DECLINE')
  })

  const collection = computed(() => {
    const obj: Deposits = {}

    cleanDeposits.value?.filter((dep, index) => {
      const currentDate = dep.date
      const brand = dep.cardBrand === 'AMEX' ? 'amex' : 'visa'
      if (index && currentDate !== '') {
        if (!obj[currentDate]) {
          obj[currentDate] = {
            amex: {
              approved: [],
              settled: [],
            },
            visa: {
              approved: [],
              settled: [],
            },
          }
        }
        obj[currentDate][brand][dep.transState.toLowerCase()].push(dep)
      }
      console.log(obj)

      return obj
    })

    const amexDeps = cleanDeposits.value?.filter((dep) => dep.cardBrand === 'AMEX')
    const otherDeps = cleanDeposits.value?.filter((dep) => dep.cardBrand !== 'AMEX')
    return {
      amex: {
        approved: amexDeps?.filter((d) => d.transState === 'APPROVAL'),
        settled: amexDeps?.filter((d) => d.transState === 'SETTLED'),
      },
      other: {
        approved: otherDeps?.filter((d) => d.transState === 'APPROVAL'),
        settled: otherDeps?.filter((d) => d.transState === 'SETTLED'),
      },
    }
  })

  const allAmex = computed(() => {
    const amex = cleanDeposits.value?.filter((dep) => dep.cardBrand === 'AMEX')
    const approved = amex?.filter((d) => d.transState === 'APPROVAL')
    const settled = amex?.filter((d) => d.transState === 'SETTLED')
    return {
      approved,
      settled,
    }
  })

  const allOther = computed(() => {
    const others = cleanDeposits.value?.filter((dep) => dep.cardBrand !== 'AMEX')
    const approved = others?.filter((d) => d.transState === 'APPROVAL')
    const settled = others?.filter((d) => d.transState === 'SETTLED')
    return {
      approved,
      settled,
    }
  })

  return { allDeposits, cleanDeposits, allAmex, allOther, collection }
})
