import { makeAutoObservable } from 'mobx'

export default class UserStore {
  username = 'Guest'

  constructor() {
    makeAutoObservable(this)
  }

  setUsername(newUsername: string) {
    this.username = newUsername
  }
}
