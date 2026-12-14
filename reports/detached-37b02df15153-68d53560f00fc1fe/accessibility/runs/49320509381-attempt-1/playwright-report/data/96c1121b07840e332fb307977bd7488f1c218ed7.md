# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: feature-states.spec.ts >> advanced filter — conditional detail visible
- Location: e2e/accessibility/feature-states.spec.ts:225:1

# Error details

```
Error: A11Y_VIOLATIONS

expect(received).toEqual(expected) // deep equality

- Expected  -  1
+ Received  + 21

- Array []
+ Array [
+   Object {
+     "engine": "axe",
+     "issueCount": 1,
+     "reviewCount": 0,
+     "reviewRules": Array [],
+     "rules": Array [
+       "heading-order",
+     ],
+     "status": "issues-found",
+   },
+   Object {
+     "engine": "wave-like",
+     "issueCount": 2,
+     "rules": Array [
+       "heading-order",
+       "duplicate-id",
+     ],
+     "status": "issues-found",
+   },
+ ]
```

# Page snapshot

```yaml
- generic [ref=e2]:
  - link "Skip to main content" [ref=e3] [cursor=pointer]:
    - /url: "#main-content"
  - main [ref=e5]:
    - heading "Advanced filter contracts" [level=1] [ref=e6]
    - generic [ref=e8]:
      - generic [ref=e10]:
        - heading "Include details" [level=3] [ref=e12]
        - group "Include details" [ref=e14]:
          - generic [ref=e15]:
            - radio "No detail" [ref=e16] [cursor=pointer]
            - generic [ref=e17] [cursor=pointer]: No detail
          - generic [ref=e18]:
            - radio "Include detail" [checked] [active] [ref=e19] [cursor=pointer]
            - generic [ref=e20] [cursor=pointer]: Include detail
      - generic [ref=e22]:
        - heading "Detail" [level=3] [ref=e24]
        - textbox "Detail" [ref=e26]
      - separator [ref=e27]
      - button "Apply advanced filters" [ref=e30] [cursor=pointer]
    - status [ref=e31]: "null"
    - status [ref=e32]: "null"
```

# Test source

```ts
  131 |   const outcomes = await collectAccessibilityEvidence(page, testInfo);
  132 |   expect(outcomes.filter((outcome) => outcome.issueCount > 0), ASSERTION_MARKER).toEqual([]);
  133 | });
  134 | 
  135 | test('case sharing — no-change validation', async ({ page }, testInfo) => {
  136 |   await page.goto('/coverage/case-sharing');
  137 |   await page.getByRole('button', { name: 'Continue', exact: true }).click();
  138 |   await expect(page.getByRole('alert')).toContainText('You have not requested any changes to case sharing');
  139 |   const outcomes = await collectAccessibilityEvidence(page, testInfo);
  140 |   expect(outcomes.filter((outcome) => outcome.issueCount > 0), ASSERTION_MARKER).toEqual([]);
  141 | });
  142 | 
  143 | test('case sharing — pending addition', async ({ page }, testInfo) => {
  144 |   await page.goto('/coverage/case-sharing');
  145 |   const sharing = new CaseSharingPage(page);
  146 |   await sharing.addSam();
  147 |   await expect(sharing.case('DEMO-001').getByRole('row', { name: /Sam Morgan/ })).toContainText('To be added');
  148 |   await expect(sharing.case('DEMO-002').getByRole('row', { name: /Sam Morgan/ })).toContainText('To be added');
  149 |   const outcomes = await collectAccessibilityEvidence(page, testInfo);
  150 |   expect(outcomes.filter((outcome) => outcome.issueCount > 0), ASSERTION_MARKER).toEqual([]);
  151 | });
  152 | 
  153 | test('case sharing — confirmation', async ({ page }, testInfo) => {
  154 |   await page.goto('/coverage/case-sharing');
  155 |   const sharing = new CaseSharingPage(page);
  156 |   await sharing.addSam();
  157 |   await page.getByRole('button', { name: 'Continue', exact: true }).click();
  158 |   await expect(page).toHaveURL(/\/coverage\/case-sharing\/confirmation$/);
  159 |   await expect(sharing.confirmation('DEMO-001').getByRole('row', { name: /Sam Morgan/ })).toContainText('To be added');
  160 |   const outcomes = await collectAccessibilityEvidence(page, testInfo);
  161 |   expect(outcomes.filter((outcome) => outcome.issueCount > 0), ASSERTION_MARKER).toEqual([]);
  162 | });
  163 | 
  164 | test('address — initial lookup', async ({ page }, testInfo) => {
  165 |   await page.goto('/coverage/address');
  166 |   await expect(page.getByLabel('Enter a UK postcode')).toBeVisible();
  167 |   await expect(page.getByRole('button', { name: 'Find address', exact: true })).toBeEnabled();
  168 |   const outcomes = await collectAccessibilityEvidence(page, testInfo);
  169 |   expect(outcomes.filter((outcome) => outcome.issueCount > 0), ASSERTION_MARKER).toEqual([]);
  170 | });
  171 | 
  172 | test('address — invalid postcode', async ({ page }, testInfo) => {
  173 |   await page.goto('/coverage/address');
  174 |   await page.getByRole('button', { name: 'Find address', exact: true }).click();
  175 |   await expect(page.locator('#addressLookup')).toContainText('Enter a valid postcode');
  176 |   const outcomes = await collectAccessibilityEvidence(page, testInfo);
  177 |   expect(outcomes.filter((outcome) => outcome.issueCount > 0), ASSERTION_MARKER).toEqual([]);
  178 | });
  179 | 
  180 | test('address — lookup results', async ({ page }, testInfo) => {
  181 |   await page.goto('/coverage/address');
  182 |   await new AddressPage(page).lookup();
  183 |   await expect(page.locator('#addressList option')).toHaveText(['2 addresses found', '10 Demo Street, Testville', '12 Demo Street, Testville']);
  184 |   const outcomes = await collectAccessibilityEvidence(page, testInfo);
  185 |   expect(outcomes.filter((outcome) => outcome.issueCount > 0), ASSERTION_MARKER).toEqual([]);
  186 | });
  187 | 
  188 | test('address — selected address', async ({ page }, testInfo) => {
  189 |   await page.goto('/coverage/address');
  190 |   await new AddressPage(page).lookup();
  191 |   await page.getByLabel('Select an address', { exact: true }).selectOption({ label: '12 Demo Street, Testville' });
  192 |   await expect(page.getByLabel('Building and Street', { exact: true })).toHaveValue('12 Demo Street');
  193 |   const outcomes = await collectAccessibilityEvidence(page, testInfo);
  194 |   expect(outcomes.filter((outcome) => outcome.issueCount > 0), ASSERTION_MARKER).toEqual([]);
  195 | });
  196 | 
  197 | test('address — manual international entry', async ({ page }, testInfo) => {
  198 |   await page.goto('/coverage/address');
  199 |   await page.getByRole('link', { name: 'I can\'t enter a UK postcode', exact: true }).click();
  200 |   await page.getByRole('radio', { name: 'No', exact: true }).check();
  201 |   await expect(page.getByLabel('Country', { exact: true })).toBeVisible();
  202 |   await expect(page.getByLabel('Postcode (Optional)', { exact: true })).toBeVisible();
  203 |   const outcomes = await collectAccessibilityEvidence(page, testInfo);
  204 |   expect(outcomes.filter((outcome) => outcome.issueCount > 0), ASSERTION_MARKER).toEqual([]);
  205 | });
  206 | 
  207 | test('user management — first page and detail panels', async ({ page }, testInfo) => {
  208 |   await page.goto('/coverage/users');
  209 |   await expect(page.getByRole('link', { name: 'Demo User 1', exact: true })).toBeVisible();
  210 |   await expect(page.getByRole('region', { name: 'Selected user details', exact: true })).toBeVisible();
  211 |   await expect(page.getByRole('region', { name: 'Invited user details', exact: true })).toBeVisible();
  212 |   const outcomes = await collectAccessibilityEvidence(page, testInfo);
  213 |   expect(outcomes.filter((outcome) => outcome.issueCount > 0), ASSERTION_MARKER).toEqual([]);
  214 | });
  215 | 
  216 | test('user management — next page', async ({ page }, testInfo) => {
  217 |   await page.goto('/coverage/users');
  218 |   await new UserManagementPage(page).next.click();
  219 |   await expect(page.getByRole('link', { name: 'Demo User 51', exact: true })).toBeVisible();
  220 |   await expect(page.locator('.hmcts-pagination__results')).toHaveText('Showing 51 to 51 of 51 results');
  221 |   const outcomes = await collectAccessibilityEvidence(page, testInfo);
  222 |   expect(outcomes.filter((outcome) => outcome.issueCount > 0), ASSERTION_MARKER).toEqual([]);
  223 | });
  224 | 
  225 | test('advanced filter — conditional detail visible', async ({ page }, testInfo) => {
  226 |   const filter = new AdvancedFilterPage(page);
  227 |   await filter.openConditional();
  228 |   await filter.enableDetail();
  229 |   await expect(filter.detail).toBeVisible();
  230 |   const outcomes = await collectAccessibilityEvidence(page, testInfo);
> 231 |   expect(outcomes.filter((outcome) => outcome.issueCount > 0), ASSERTION_MARKER).toEqual([]);
      |                                                                                  ^ Error: A11Y_VIOLATIONS
  232 | });
  233 | 
  234 | test('advanced filter — maximum-selection error', async ({ page }, testInfo) => {
  235 |   const filter = new AdvancedFilterPage(page);
  236 |   await filter.open('limits');
  237 |   await filter.civilPreference.check();
  238 |   await filter.familyPreference.check();
  239 |   await filter.applyFilters();
  240 |   await expect(filter.categoriesError).toHaveText('Error: Choose at most one category');
  241 |   const outcomes = await collectAccessibilityEvidence(page, testInfo);
  242 |   expect(outcomes.filter((outcome) => outcome.issueCount > 0), ASSERTION_MARKER).toEqual([]);
  243 | });
  244 | 
  245 | test('advanced filter — text and email validation errors', async ({ page }, testInfo) => {
  246 |   const filter = new AdvancedFilterPage(page);
  247 |   await filter.open('text');
  248 |   await filter.name.fill('Al');
  249 |   await filter.email.fill('invalid-email');
  250 |   await filter.applyFilters();
  251 |   await expect(filter.nameError).toHaveText('Error: Enter at least three characters');
  252 |   await expect(filter.emailError).toHaveText('Error: Enter a valid email');
  253 |   const outcomes = await collectAccessibilityEvidence(page, testInfo);
  254 |   expect(outcomes.filter((outcome) => outcome.issueCount > 0), ASSERTION_MARKER).toEqual([]);
  255 | });
  256 | 
  257 | test('find person — expanded judicial suggestions', async ({ page }, testInfo) => {
  258 |   const search = new SearchPage(page);
  259 |   await search.openPerson('judicial', true);
  260 |   await search.search('Alex');
  261 |   await expect(search.options).toHaveText(['Judge Alex Taylor (alex@example.test)']);
  262 |   const outcomes = await collectAccessibilityEvidence(page, testInfo);
  263 |   expect(outcomes.filter((outcome) => outcome.issueCount > 0), ASSERTION_MARKER).toEqual([]);
  264 | });
  265 | 
  266 | test('search judicials — expanded suggestions', async ({ page }, testInfo) => {
  267 |   const search = new SearchPage(page);
  268 |   await search.openJudicials();
  269 |   await search.search('Alex');
  270 |   await expect(search.options).toHaveText(['Judge Alex Taylor (alex@example.test)']);
  271 |   const outcomes = await collectAccessibilityEvidence(page, testInfo);
  272 |   expect(outcomes.filter((outcome) => outcome.issueCount > 0), ASSERTION_MARKER).toEqual([]);
  273 | });
  274 | 
  275 | test('lifecycle — service messages and enabled feature content', async ({ page, context }, testInfo) => {
  276 |   const lifecycle = new LifecyclePage(page, context);
  277 |   await lifecycle.open();
  278 |   await expect(lifecycle.firstEnglishHeading).toBeVisible();
  279 |   await expect(lifecycle.secondMessage).toBeVisible();
  280 |   await lifecycle.enableCurrentFeature();
  281 |   await expect(lifecycle.featureContent).toHaveCount(1);
  282 |   const outcomes = await collectAccessibilityEvidence(page, testInfo);
  283 |   expect(outcomes.filter((outcome) => outcome.issueCount > 0), ASSERTION_MARKER).toEqual([]);
  284 | });
  285 | 
  286 | test('lifecycle — standalone bilingual service message', async ({ page, context }, testInfo) => {
  287 |   const lifecycle = new LifecyclePage(page, context);
  288 |   await lifecycle.open({ fixture: 'standalone' });
  289 |   await expect(lifecycle.standalone.locator('strong')).toHaveText('Safe English notice');
  290 |   await expect(lifecycle.standaloneHide).toBeVisible();
  291 |   const outcomes = await collectAccessibilityEvidence(page, testInfo);
  292 |   expect(outcomes.filter((outcome) => outcome.issueCount > 0), ASSERTION_MARKER).toEqual([]);
  293 | });
  294 | 
```