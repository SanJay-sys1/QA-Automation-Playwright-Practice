import { test, request, expect } from "@playwright/test";

let reqContext1;
test.beforeAll("Before All the test", async () => {
  reqContext1 = await request.newContext({
    baseURL: "https://restful-booker.herokuapp.com",
    extraHTTPHeaders: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
  });
});

test("API Testing Post Call 1", async ({}) => {
  const resp1 = await reqContext1.post("/booking", {
    data: {
      firstname: "Jim",
      lastname: "Brown",
      totalprice: 111,
      depositpaid: true,
      bookingdates: {
        checkin: "2018-01-01",
        checkout: "2019-01-01",
      },
      additionalneeds: "Breakfast",
    },
  });
  const resp2 = await resp1.json();
  console.log(resp2);
  expect(resp1.status()).toBe(200);
  expect(resp2.booking).toMatchObject({
    firstname: "Jim",
    lastname: "Brown",
    totalprice: 111,
    depositpaid: true,
    bookingdates: { checkin: "2018-01-01", checkout: "2019-01-01" },
    additionalneeds: "Breakfast",
  });
});

test("API with UI verification", async ({ request, page }) => {
  const resp3 = await request.post("https://api.demoblaze.com/addtocart", {
    data: {
      id: "90f00e36-3cef-298d-a2bc-4405c36146fc",
      cookie: "user=7118f28c-60b6-0ff0-7ae7-18766ed162f6",
      prod_id: 3,
      flag: false,
    },
  });
  expect(resp3.status()).toBe(200)
});
 