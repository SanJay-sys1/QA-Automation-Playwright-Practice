import {test, expect} from "@playwright/test"

test("Annotate test 1", {
    annotation: {
        type:"Jira Story",
        description:"hello"
    }
}, async({page}) => {
    await page.goto("https://www.google.com/?hl=en");
    await expect(page).toHaveTitle("Google")
})

test("Annotate test 2", {
    tag: "@UI",
    annotation:[
        {
            type:"Google Title Verification",
            description: "We are going to verfiy google title"
        },
        {
            type: "Jira Story",
            description: "Hello World"
        }
    ]
}, async({page}) => {
    await page.goto("https://www.google.com/?hl=en");
    await expect(page).toHaveTitle("Google")
    
})

test.describe("Describe Block 1", async() =>{
    test("Practice Test1", async () => {
        console.log("Practice Test 1");
    });

    test("Practice Test2", async () => {
        console.log("Practice Test 2");
    });

    test("Practice Test3", async () => {
        console.log("Practice Test 3");
    });
})