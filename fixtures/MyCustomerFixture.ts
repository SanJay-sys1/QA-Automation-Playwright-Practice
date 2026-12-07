
// import { test as baseTest } from "@playwright/test";

// type MyFixtures = {
//     fixture1: any;
// };
// type MyWorkerFixtures = {
//     workerFixture1: any;
// };

// export const test = baseTest.extend<MyFixtures , MyWorkerFixtures>({
//     fixture1: async ({}, use) => {
//         const fixture1 = "This is my fixture1";

//         console.log("Before test execution of fixture1");

//         await use(fixture1);

//         console.log("After test execution of fixture1");
//     },

//     workerFixture1: [async ({}, use) => {
//         const workerFixture1 = "This is my worker fixture";

//         console.log("Before test execution of worker fixture");

//         await use(workerFixture1);

//         console.log("After test execution of worker fixture");
//     },{scope: 'worker'}]

// });
