function formatTimeAgo(timestamp:string|Date)
{
    timestamp = new Date(timestamp)
    let milliTime = timestamp.getTime()
    // console.log(milliTime)
    let diffrence = Date.now()-milliTime
    let day = diffrence/(3600000*24)
    if(Math.floor(day)==1)return "Yesterday"
    if(Math.floor(day))return `${Math.floor(day)} days ago`
    let hour = diffrence/(3600000)
    if(Math.floor(hour))return `${Math.floor(hour)} hours ago`
    let minute = diffrence/(60000)
    if(Math.floor(minute))return `${Math.floor(minute)} minutes ago`
    let second = diffrence/(1000)
    if(Math.floor(second))return `${Math.floor(second)} seconds ago`
}

console.log(formatTimeAgo('Nov 10 2024 15:38:47'))
console.log(formatTimeAgo('Jan 10 2025 15:38:47'))
console.log(formatTimeAgo('Nov 10 2025 15:38:47'))
console.log(formatTimeAgo('Nov 15 2025 11:38:47'))
console.log(formatTimeAgo('Nov 15 2025 15:38:47'))
console.log(formatTimeAgo('Nov 15 2025 16:07:47'))