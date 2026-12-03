import { expect, test } from "@playwright/test";

const token = "A".repeat(43);
const otherToken = "B".repeat(43);
const enterPath = "**/api/v1/invitations/enter";

test("previews a link with an existing cookie and confirms on Enter App", async ({
  baseURL,
  context,
  page,
}) => {
  const host = new URL(baseURL!).hostname;
  await context.addCookies([{
    name: "invitation",
    value: otherToken,
    domain: host,
    path: "/api",
    secure: true,
    httpOnly: true,
    sameSite: "Lax",
  }]);
  const confirmations: unknown[] = [];
  await page.route(enterPath, async (route) => {
    confirmations.push(route.request().postDataJSON());
    await route.fulfill({
      status: 204,
      headers: {
        "Set-Cookie": `invitation=${token}; Path=/api; Secure; HttpOnly; SameSite=Lax`,
      },
    });
  });
  await page.route("**/api/v1/pricing-plans", async (route) => {
    const cookie = await route.request().headerValue("cookie");
    if (cookie !== `invitation=${token}`) {
      await route.fulfill({ status: 401 });
      return;
    }
    await route.fulfill({
      json: [{
        id: 1,
        pricingPlan: "STANDARD - Standard plan",
        product: "CHECKING - Checking",
        region: "US - United States",
        activeFrom: "2026-01-01",
        activeThrough: "9999-12-31",
        updatedOn: "2026-01-01T00:00:00Z",
        updatedBy: "Test",
      }],
    });
  });

  await page.goto(`/?invitation=${token}`);
  await expect(page.getByRole("button", { name: "Enter App" })).toBeEnabled();
  expect(confirmations).toEqual([]);
  expect(await context.cookies()).toEqual([
    expect.objectContaining({ name: "invitation", value: otherToken }),
  ]);

  await page.getByRole("button", { name: "Enter App" }).click();
  await expect(page).toHaveURL("/welcome");
  expect(confirmations).toEqual([{ token }]);
  expect(await context.cookies()).toEqual([
    expect.objectContaining({
      name: "invitation",
      value: token,
      path: "/api",
      httpOnly: true,
      secure: true,
      sameSite: "Lax",
    }),
  ]);

  await page.getByRole("button", { name: "Pricing Plans" }).click();
  await expect(page.getByText("STANDARD - Standard plan")).toBeVisible();
});

test("shows the existing Backend error when confirmation is denied", async ({ context, page }) => {
  await page.route(enterPath, (route) => route.fulfill({
    status: 401,
    json: { message: "Invitation is invalid or expired" },
  }));

  await page.goto(`/?invitation=${token}`);
  await page.getByRole("button", { name: "Enter App" }).click();

  await expect(page.getByRole("alert")).toHaveText("Status 401: Invitation is invalid or expired");
  await expect(page).toHaveURL(`/?invitation=${token}`);
  expect(await context.cookies()).toEqual([]);
});
