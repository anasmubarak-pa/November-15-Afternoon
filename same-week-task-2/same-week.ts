function checkSameWeek(date1:string|Date,date2:string|Date)
{
    date1 = new Date(date1)
    date2 = new Date(date2)
    //making sure the second date is largest
    if(date2.getTime()<date1.getTime())
    {
        let temp = structuredClone(date1)
        date1 = structuredClone(date2)
        date2 = structuredClone(temp)
    }
    let daysBetween = (date1.getTime()-date2.getTime())/(3600000)
    if(daysBetween>7) return false
    if(date2.getDay()<date1.getDay()) return false
    return true
}

function testProgram(recieved:boolean,expected:boolean)
{
    JSON.stringify(recieved)==JSON.stringify(expected)?console.log('Pass'):console.log('Fail')
}

console.log(checkSameWeek("2025-01-02","2025-01-05"))
// console.log(checkSameWeek("2025-01-05","2025-01-02"))
// console.log(checkSameWeek("2025-01-04","2025-01-03"))
// console.log(checkSameWeek("2025-01-02","2025-01-03"))
testProgram(checkSameWeek("2025-01-02","2025-01-05"),false)
testProgram(checkSameWeek("2025-01-05","2025-01-05"),true)
testProgram(checkSameWeek("2025-01-05","2025-01-02"),false)
testProgram(checkSameWeek("2025-01-04","2025-01-03"),true)
testProgram(checkSameWeek("2025-01-02","2025-01-03"),true)
testProgram(checkSameWeek("2025-01-01","2025-01-02"),true)
testProgram(checkSameWeek("2025-01-01","2025-01-03"),true)
