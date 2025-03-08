import { makeAutoObservable } from 'mobx'

export default class CounterStore {
  count = 0

  constructor(initialValue = 0) {
    this.count = initialValue
    makeAutoObservable(this)
  }

  increment() {
    this.count++
  }

  decrement() {
    this.count--
  }

  reset() {
    this.count = 0
  }
}
