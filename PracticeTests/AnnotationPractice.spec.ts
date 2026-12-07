import {test, expect} from '@playwright/test'

// test.skip(({browserName})=>{
//         return browserName==="chromium"
// })
test.describe("Practice of describe", async() =>{
    test.skip(({browserName})=>{
        return browserName==="chromium"
    })
    test("Practice Test 1", async({page}) =>{
        console.log("Starting of test 1")
        console.log("Ending of test 1")
    })
    test("Practice Test 2", async({page}) =>{
        console.log("Starting of test 2")
        console.log("Ending of test 2")
    })
     test("Practice Test 3", async({page}) =>{
        console.log("Starting of test 3")
        console.log("Ending of test 3")
    })
})
// test.only("Practice Test 4", async({page}) =>{
//         console.log("Starting of test 4")
//         console.log("Ending of test 4")
//     })

test.skip("Practice Test 5", async({page, browserName}) =>{
        // test.skip()
        test.skip(browserName === "chromium")
        console.log("Starting of test 5")
        console.log("Ending of test 5")
    })
// test.fixme("Practice Test 6", async({page}) =>{
//         console.log("Starting of test 6")
//         console.log("Ending of test 6")
// })

test("Practice Test 7", async({page}) =>{
    // test.slow()
    // test.setTimeout(120000)
    test.fail()
        console.log("Starting of test 7")
        console.log("Ending of test 7")
    })