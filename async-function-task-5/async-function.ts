async function getValueUntilGreaterThanTen(fetchFn:Function) {
    let retunVal:number
    while(true)
    {
     retunVal = await fetchFn()
     if(retunVal>10){
        return retunVal
     } 
    }
}
// console.log(getValueUntilGreaterThanTen(async ()=>Math.floor(Math.random()*20)+1))
getValueUntilGreaterThanTen(async ()=>Math.floor(Math.random()*20)+1).then((e)=>console.log(e))

function testProgram(recieved:boolean,expected:boolean)
{
    JSON.stringify(recieved)==JSON.stringify(expected)?console.log('Pass'):console.log('Fail')
}