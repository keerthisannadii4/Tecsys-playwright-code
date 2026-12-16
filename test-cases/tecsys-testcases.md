# Feature: Tecsys Website Form Validation & Input Handling
**Base URL:** https://www.tecsys.com
**Scope:** Verify UI interactions, field population, and client-side validation across public inquiry and resource forms without triggering any form submissions.

---

## TC-01: Populate "Request a Demo" / "Contact Us" Form with Valid Business Details
- **Preconditions:** User is on the Tecsys homepage (`https://www.tecsys.com`) and accepts or dismisses the cookie consent banner if displayed.
- **Steps:**
  1. Click the primary **"Contact Us"** or **"Request a Demo"** CTA button in the top navigation bar.
  2. Fill in **First Name** with `Alex`.
  3. Fill in **Last Name** with `Rivera`.
  4. Fill in **Business Email** with `alex.rivera@example-supplychain.com`.
  5. Fill in **Company** with `NorthStar Logistics`.
  6. Fill in **Job Title** with `Supply Chain Director`.
  7. Select **Country / Region** as `Canada` (and Province/State if dynamically revealed).
  8. Enter a message in the **Comments / How can we help?** field: `Interested in warehouse management system demo.`
- **Expected Result:** All fields accept valid input without client-side validation errors, and the primary CTA button is visible and enabled.

---

## TC-02: Verify Required Field Blur Validation on Contact / Demo Form
- **Preconditions:** User has navigated to the Tecsys **Contact Us** form page.
- **Steps:**
  1. Click into the mandatory **First Name** input field, leave it empty, and press `Tab` (blur) to move focus to the next field.
  2. Repeat focus-and-blur without entering values for **Last Name**, **Business Email**, and **Company**.
- **Expected Result:** Inline validation messages appear highlighting the required fields upon blur, and no network POST request is sent.

---

## TC-03: Reject Personal / Free Email Domains or Malformed Email Addresses
- **Preconditions:** User is on the Tecsys **Contact Us** or **Resource Download** form page.
- **Steps:**
  1. Enter valid values for **First Name** (`Alex`), **Last Name** (`Rivera`), and **Company** (`NorthStar Logistics`).
  2. Enter a malformed email (`alex.rivera@invalid`) into the **Business Email** field and click outside the field (blur).
  3. Replace the email with a consumer email address (`alex.rivera@gmail.com`) and click outside the field (blur).
- **Expected Result:** A validation error is displayed for the malformed email format (`alex.rivera@invalid`), and if business-email-only rules are enforced on blur, a warning prompts the user to enter a valid work email address.

---

## TC-04: Populate Gated Resource / Whitepaper Download Form
- **Preconditions:** User navigates to the **Resources** section on `https://www.tecsys.com` and opens a gated whitepaper, case study, or eBook.
- **Steps:**
  1. Locate the embedded resource download form on the page.
  2. Enter **First Name** (`Jordan`), **Last Name** (`Lee`), **Business Email** (`jordan.lee@example-health.org`), and **Company** (`Metro Health Network`).
  3. Select an industry or role option if required by the form.
- **Expected Result:** All fields populate cleanly without console errors or inline validation warnings, and the download CTA button is visible and enabled.

---

## TC-05: Newsletter Form Email Input & Blur Validation
- **Preconditions:** User is on the Tecsys homepage (`https://www.tecsys.com`) and scrolls to the footer newsletter signup section (or navigates to the newsletter subscription block).
- **Steps:**
  1. Click into the newsletter email input field, leave it blank, and click outside the field (blur).
  2. Enter an invalid email (`qa.test@invalid`) into the newsletter email field and blur.
  3. Replace it with a valid work email (`qa.test@example-supplychain.com`) and blur.
- **Expected Result:** Invalid or empty states trigger inline validation feedback where supported, and entering a valid work email clears all validation warnings without triggering any POST request.