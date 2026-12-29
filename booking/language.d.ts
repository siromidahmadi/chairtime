interface Window {
  ChairLanguage: {
    readonly locale: string
    tr(key:string,...values:string[]):string
    watch(root:ShadowRoot):()=>void
  }
}
