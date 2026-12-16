# Tecsys Website – Sample Test Cases (Non-Submission Flows)

---

## TC_01: Verify Primary Header Navigation Menu & Submenu Routing
* **Objective:** Ensure users can expand primary navigation categories and navigate to corresponding solution pages without dead links.
* **Preconditions:** User has a browser open and navigates to `https://www.tecsys.com/`. Cookie banner is dismissed or accepted.
* **Test Steps:**
  1. Hover over or click the **Solutions** menu item in the top navigation bar.
  2. Observe the dropdown menu options (*Warehouse management*, *Healthcare supply chain management*, *Hospital point of use*, *Pharmacy inventory management*, *Retail order management*).
  3. Click on **Warehouse management**.
  4. Repeat steps 1–3 for **Platform** > **Platform overview** and **Industries** > **Healthcare** > **Providers**.
* **Expected Result:** 
  * Each dropdown menu opens smoothly without overlapping page elements.
  * Clicking each link routes the user to the respective page with an HTTP 200 status and matching page heading.

---

## TC_02: Verify Site Search Auto-Suggest Functionality (Without Submitting)
* **Objective:** Validate that the search bar dynamically displays relevant auto-suggestions as the user types a valid keyword.
* **Preconditions:** User is on `https://www.tecsys.com/`.
* **Test Steps:**
  1. Click the visible search icon in the header navigation bar.
  2. Verify the initial placeholder/helper state indicates no suggestions are displayed while empty.
  3. Type the keyword `Warehouse` into the search field without pressing **Enter** or clicking a submit button.
  4. Clear the input field and type a non-existent string such as `xyznonexistent123`.
* **Expected Result:**
  * Typing `Warehouse` triggers an auto-suggest dropdown populated with relevant pages, articles, or resources containing the term.
  * Typing `xyznonexistent123` displays the clean no-results state: `There are no autosuggest results for “xyznonexistent123”`.

---

## TC_03: Verify Language / Locale Switcher (English – Canada to Français – Canada)
* **Objective:** Confirm that switching the regional language toggle updates the UI text and URL structure appropriately.
* **Preconditions:** User is on the default English homepage (`https://www.tecsys.com/`).
* **Test Steps:**
  1. Locate the language selector displaying **English - Canada** in the top utility bar.
  2. Click the selector and choose **Français - Canada**.
  3. Inspect the primary navigation items (*Platform*, *Solutions*, *Industries*, *Resources*, *About us*, *Partners*) and hero banner copy.
  4. Switch the selector back to **English - Canada**.
* **Expected Result:**
  * Selecting **Français - Canada** reloads or updates the page to the localized French version of the site.
* Navigation menus, hero text, and footer links render in French without broken layouts or untranslated placeholder strings.
  * Switching back restores the English content cleanly.