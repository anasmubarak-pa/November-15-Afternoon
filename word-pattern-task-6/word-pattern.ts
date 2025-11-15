function wordPattern(pattern:string,str:string)
{
    let categories = pattern.split('')
    let words = str.split(' ')
    let vmap:Record<string,Array<string>> = {}
    if(categories.length!=words.length)return false
    for(let i=0;i<words.length;i++)
    {
        vmap[categories[i]]?vmap[categories[i]].push(words[i]):vmap[categories[i]]=[words[i]]
        if(new Set(vmap[categories[i]]).size!=1)
        {
            return false
        }
    }
    return new Set(Object.values(vmap).flat(1)).size==new Set(categories).size
}

console.log(wordPattern("abba","dog cat cat dog"))
// console.log(wordPattern("abbaa","dog cat cat dog cat"))
// console.log(wordPattern("abbaa","dog cat cat dog dog"))
// console.log(wordPattern("abbad","dog cat cat dog dog"))

function testProgram(recieved:boolean,expected:boolean)
{
    JSON.stringify(recieved)==JSON.stringify(expected)?console.log('Pass'):console.log('Fail')
}

testProgram(wordPattern("abba","dog cat cat dog"),true)
testProgram(wordPattern("abbad","dog cat cat dog"),false)
testProgram(wordPattern("abbaa","dog cat cat dog cat"),false)
testProgram(wordPattern("abbab","dog cat cat dog cat"),true)
testProgram(wordPattern("abbaa","dog cat cat dog cat"),false)
testProgram(wordPattern("abbad","dog cat cat dog dog"),false)
testProgram(wordPattern("abbaa","dog cat cat dog dog"),true)