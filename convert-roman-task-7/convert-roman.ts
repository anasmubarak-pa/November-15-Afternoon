function convertRomen(rom:string)
{
    let lookup:Record<string,number> = {'I':1,'V':5,'X':10,'L':50,'C':100,'D':500,'M':1000}
    if(lookup[rom]!=undefined)
    {
        return lookup[rom]
    }
    let temp = rom
    let val = 0
    while(temp!='')
    {
        if((((lookup[temp[0]]!=1||lookup[temp[0]]!=10||lookup[temp[0]]!=100||lookup[temp[0]]!=1000))||(temp.length=rom.length||temp.length==1))&&(lookup[temp[1]]<=lookup[temp[0]]))
        {
            val+=lookup[temp[0]]
            temp = temp.replace(temp[0],'')
        }
        else
        {
            val+=lookup[temp[1]]-lookup[temp[0]]
            temp = temp.replace(temp[0],'')
            temp = temp.replace(temp[0],'')
        }
    }
    return val
}

function testProgram(recieved:number,expected:number)
{
    JSON.stringify(recieved)==JSON.stringify(expected)?console.log('Pass'):console.log('Fail')
}

console.log(convertRomen('MCMXCIV'))
testProgram(convertRomen('MCMXCIV'),1994)
testProgram(convertRomen('MM'),2000)
testProgram(convertRomen('MMXXV'),2025)