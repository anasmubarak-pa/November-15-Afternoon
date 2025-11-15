function flattenObject(obj:object|Record<string,object|number|string>,retunObj={},current='')
{
    for(let key in obj)
    {
        if(typeof obj[key]=='object')
        {
            flattenObject(obj[key],retunObj,current?current+'.'+key:current+key)
        }
        else
        {
            current = current?current+'.'+key:current+key
            retunObj[current]=obj[key]
            current=''
        }
    }
    return retunObj
}

console.log(flattenObject({a:{b:{c:1}}, d:2}))
console.log(flattenObject({a:{b:{c:{d:1}}}, d:2}))
function testProgram(recieved:object,expected:object)
{
    JSON.stringify(recieved)==JSON.stringify(expected)?console.log('Pass'):console.log('Fail')
}

testProgram(flattenObject({a:{b:{c:1}}, d:2}),{'a.b.c':1,'d':2})
testProgram(flattenObject({a:{b:{c:{d:1}}}, d:2}),{'a.b.c.d':1,'d':2})
testProgram(flattenObject({d:3}),{d:3})
testProgram(flattenObject({a:{b:1},c:{d:2}}),{'a.b':1,'c.d':2})
testProgram(flattenObject({}),{})
testProgram(flattenObject({a:{c:'hi'}}),{'a.c':'hi'})
testProgram(flattenObject({1:{2:{3:{4:{5:{6:7}}}}}}),{'1.2.3.4.5.6':7})