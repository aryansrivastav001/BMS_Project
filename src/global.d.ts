declare global{
  var mongoose:{
    conn:Connection | null,
    promise:Promise<Connections>|null
  }
}
export {}