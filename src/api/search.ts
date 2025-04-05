let callCount = 0
export const searchApi = (): Promise<number> => {
  return new Promise((resolve) => {
    const currentCall = ++callCount
    const delay = Math.random() * 500 + 500

    setTimeout(() => {
      resolve(currentCall)
    }, delay)
  })
}
