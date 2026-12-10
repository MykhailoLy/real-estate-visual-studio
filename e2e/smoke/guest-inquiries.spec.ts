import { expect, test } from "@playwright/test";
import { installSmokeNetworkGuards } from "../support/network";

test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("picchuspot_cookie_consent", "rejected"));
});

test("mobile Spanish local navigation preserves the tour and opens a service-specific draft", async ({ page }, testInfo) => {
  const guard = await installSmokeNetworkGuards(page, testInfo);
  await page.goto("/es");
  await expect(page.getByRole("link", { name: "Fotografía y tours 360° en Alicante y la Costa Blanca" })).toHaveAttribute("href", "/es/local");
  await page.getByRole("button", { name: "Abrir menú" }).click();
  await page.getByRole("dialog").getByRole("link", { name: "Media inmobiliaria local" }).click();
  await expect(page).toHaveURL(/\/es\/local$/);
  await page.getByRole("link", { name: "Ver tours 360°" }).click();
  const language = page.getByRole("navigation", { name: "Seleccionar idioma" });
  await language.getByRole("link", { name: "English" }).click();
  await expect(page).toHaveURL(/\/local#360-virtual-tours$/);
  await page.getByRole("navigation", { name: "Select language" }).getByRole("link", { name: "Español" }).click();
  await expect(page).toHaveURL(/\/es\/local#360-virtual-tours$/);
  for (const [id, service] of [["real-estate-photography", "Fotografía inmobiliaria"], ["360-virtual-tours", "Tours virtuales 360°"]]) {
    const href = await page.locator(`article[id="${id}"]`).getByRole("link", { name: "Consultar fecha por correo" }).getAttribute("href");
    const draft = new URL(href!);
    expect(draft.protocol).toBe("mailto:");
    expect(draft.pathname).toBe("hello@picchuspot.com");
    expect(draft.searchParams.get("subject")).toContain(service);
    expect(draft.searchParams.get("body")).toContain("Municipio:\r\nFecha aproximada:");
  }
  await guard.expectClean();
});

for (const [slug, service, unit] of [
  ["virtual-staging", "Virtual Staging", "images"],
  ["virtual-renovation", "Virtual Renovation", "images"],
  ["floor-plans", "Floor Plans", "floors"],
]) {
  test(`guest quote for ${slug} carries quantity and deadline into the email draft`, async ({ page }, testInfo) => {
    const guard = await installSmokeNetworkGuards(page, testInfo);
    await page.goto(`/pricing/${slug}`);
    await page.getByText("Get a project quote", { exact: true }).click();
    await page.getByLabel(`Number of ${unit}`).fill("4");
    await page.getByLabel("Requested deadline").fill("2027-01-19");
    const href = await page.getByRole("link", { name: "Open email draft" }).getAttribute("href");
    const draft = new URL(href!);
    expect(draft.protocol).toBe("mailto:");
    expect(draft.pathname).toBe("hello@picchuspot.com");
    expect(draft.searchParams.get("subject")).toContain(service);
    expect(draft.searchParams.get("body")).toContain(`Number of ${unit}: 4\r\nRequested deadline: 2027-01-19`);
    await expect(page).toHaveURL(new RegExp(`/pricing/${slug}$`));
    await guard.expectClean();
  });
}
