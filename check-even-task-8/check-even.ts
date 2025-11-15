function checkEven(num:number)
{
    return !String(num/2).includes('.')
}

console.log(checkEven(2))
console.log(checkEven(3))
console.log(checkEven(4))
function testProgram(recieved:boolean,expected:boolean)
{
    JSON.stringify(recieved)==JSON.stringify(expected)?console.log('Pass'):console.log('Fail')
}

testProgram(checkEven(2),true)
testProgram(checkEven(3),false)
testProgram(checkEven(4),true)
testProgram(checkEven(1555),false)
testProgram(checkEven(2000),true)
testProgram(checkEven(1000000),true)