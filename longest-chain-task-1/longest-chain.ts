function longestChain(arr:Array<number>)
{
    let result:Array<Array<number>> = []
    function backTrack(path:Array<number>,start:number)
    {
        if(arr[start]==undefined)
        {
                result.push([...path])
                return
        }
        if(arr[start]>path[path.length-1]||path.length==0)path.push(arr[start])
        backTrack(path,start+1)
        path.pop()
        backTrack(path,start+1)
    }
    backTrack([],0)
    result = result.sort((a,b)=>b.length-a.length)
    let tempArray:Array<string>=[]
    for(let element of result)
    {
        tempArray.push(JSON.stringify(element))
    }
    tempArray = Array.from(new Set(tempArray))
    result = tempArray.map((e)=>JSON.parse(e))
    let largest = result[0].length
    // console.log(result.filter((e)=>e.length==largest))
    return result.filter((e)=>e.length==largest).length==1?result[0]:result.filter((e)=>e.length==largest)
}

console.log(longestChain([5, 1, 2, 3]))
console.log(longestChain([5, 1, 2, 3, 0, 4, 6]))

function testProgram(recieved:Array<Array<number>>|Array<number>,expected:Array<Array<number>>|Array<number>)
{
    JSON.stringify(recieved)==JSON.stringify(expected)?console.log('Pass'):console.log('Fail')
}

testProgram(longestChain([5, 1, 2, 3]),[1,2,3])
testProgram(longestChain([5, 1, 2, 3,4]),[1,2,3,4])
testProgram(longestChain([5, 1, 2, 3,0,4,6]),[1,2,3,4,6])
testProgram(longestChain([5,7, 8,9,10, 2, 3]),[5,7,8,9,10])
testProgram(longestChain([100,200,300,400]),[100,200,300,400])
testProgram(longestChain([5,1,2,3]),[1,2,3])
testProgram(longestChain([5,6,7, 1, 2, 3,]),[[5,6,7],[1,2,3]])