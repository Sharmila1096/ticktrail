export default function Stats({ tasks }: any) {
  const completed = tasks.filter((t:any)=>t.is_completed).length
  const pending = tasks.length - completed

  const total = tasks.length || 1

  return (
    <div style={{marginBottom:20}}>
      <h3>Task Stats</h3>

      <Bar label="Completed" value={completed/total*100} />
      <Bar label="Pending" value={pending/total*100} />
    </div>
  )
}

function Bar({label,value}:any){
  return (
    <div style={{marginBottom:8}}>
      {label}
      <div style={{background:"#eee",height:14,borderRadius:8}}>
        <div style={{
          width:value+"%",
          height:14,
          background:"#111",
          borderRadius:8
        }}/>
      </div>
    </div>
  )
}
