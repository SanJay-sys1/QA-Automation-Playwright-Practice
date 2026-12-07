import {test, expect} from '@playwright/test'

// test.beforeEach("Practice BeforeEach", async({page}) =>{
//     console.log("Executing before each block")
// })
test("Practice Test 1", async({page}) =>{
    console.log("Starting of test 1")
    await page.goto("https://www.saucedemo.com/")
    console.log(await page.title())
    console.log("Ending of test 1")
    })

test("Practice Test 2", async({page}) =>{
    console.log("Starting of test 2")
    await page.goto("https://www.saucedemo.com/")
    console.log(await page.title())
    console.log("Ending of test 2")
    })

test("Practice Test 3", async({page}) =>{
    console.log("Starting of test 3")
    await page.goto("https://www.saucedemo.com/")
    console.log(await page.title())
    console.log("Ending of test 3")
    })


// test.afterEach(async() =>{
//     console.log("Executing after each block")
// })

test.beforeAll(async() =>{
    console.log("Executing before all")
})


test.describe("Practice of describe", async() =>{
    // test.beforeEach("Practice BeforeEach", async({page}) =>{
    // console.log("Executing before each block")
    // })

    test.afterAll("Practice BeforeEach", async({page}) =>{
    console.log("Executing before each block")
    })

    test("Practice Test 4", async({page}) =>{
    console.log("Starting of test 4")
    await page.goto("https://www.saucedemo.com/")
    console.log(await page.title())
    console.log("Ending of test 4")
    })

    test("Practice Test 5", async({page}) =>{
    console.log("Starting of test 5")
    await page.goto("https://www.saucedemo.com/")
    console.log(await page.title())
    console.log("Ending of test 5")
    })
})

test("Practice Test 6", async({page}) =>{
    console.log("Starting of test 6")
    await page.goto("https://www.saucedemo.com/")
    console.log(await page.title())
    console.log("Ending of test 6 ")
    })