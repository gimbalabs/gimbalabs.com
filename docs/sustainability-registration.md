# Sustainability Hackathon registration

The registration page lives at `/sustainabilityhackathon/register`. Until all four settings are valid, the page returns 404, the API rejects submissions and the landing page keeps its registration notice. Rebuild after changing settings. Leave the interest form and its deployment untouched.

## 1. Connect the new Google Form

1. Open [Google Forms](https://forms.google.com) as the owner and open **Registration - Sustainability Hackathon** in edit mode. Confirm it is accepting responses.
2. Open the three-dot menu → **Script editor** or **Apps Script**. Check that the project belongs to the registration form. If Code.gs contains existing work, save a copy first.
3. Copy all of [registration.gs](../scripts/registration.gs) into Code.gs, replacing the default function. Save.
4. Select **setupBridge** from the function list and click **Run**. Review permissions and authorize with the form owner's account. This reads the question IDs without submitting a response.
5. Look for **Ready. No response was submitted.** in the execution log. If a question fails, compare its exact title, field type and required setting with the script. The revenue title includes a second line. Keep the checkbox choice **Yes**.
6. Open **Project Settings → Script properties**. Copy BRIDGE_SECRET privately for Vercel. Never paste it into chat, source code or a public variable.
7. Choose **Deploy → New deployment → Select type → Web app**. Set **Execute as** to **Me** and **Who has access** to **Anyone**. Click **Deploy**. If Anyone is missing, ask your Workspace administrator about anonymous web app access. The website authenticates submissions with the secret.
8. Copy the web app URL ending in /exec. Open it in a signed-out window. Expect `{"ready":true}`. This checks configuration only. If you update the script later, run setupBridge again and use **Deploy → Manage deployments → Edit → New version → Deploy**.

## 2. Configure Vercel

1. Open the Gimbalabs website project → **Settings → Environment Variables**.
2. Add the following values individually. Save the secret as sensitive for Production. Use a trusted preview deployment for testing and avoid sharing production secrets with untrusted previews.

| Name | Value |
| --- | --- |
| SUSTAINABILITY_REGISTRATION_BRIDGE_URL | New /exec URL |
| SUSTAINABILITY_REGISTRATION_BRIDGE_SECRET | New BRIDGE_SECRET |
| SUSTAINABILITY_PRIVACY_URL | Public HTTPS link to the applicable privacy policy |
| SUSTAINABILITY_BOOKING_URL | Public HTTPS scheduling link, once ready |

3. Leave the booking variable unset in Production until launch. Confirm the privacy link opens without signing in. The agreement links to this policy and to the hackathon rules.
4. Deploy the updated website code to Preview through the project's Git integration. For an early test only, use https://example.org/ as the booking value in Preview. Never use that placeholder in Production. Redeploy after changing any value.

## 3. Connect scheduling and verify

1. Create a scheduling event that requires both admins to be available. Each admin should connect their calendar and set availability. If either admin can run an interview alone, choose a scheduling mode that assigns one available host instead.
2. Copy the participant booking link. Open it signed out and check the time zone and slots against both calendars.
3. Set SUSTAINABILITY_BOOKING_URL in Preview to that link and redeploy. Visit the preview's /sustainabilityhackathon page and select **Register**.
4. Use a clearly labeled test project and an email you control. Try Back and Continue. Enter two expenses on separate lines and leave optional fields blank. Review the rules and privacy links. Submit once if you agree.
5. In Google Forms → **Responses → Individual**, verify a single response with both expense lines, human costs, project stage and **Yes**. On the confirmation screen click **Schedule your intake interview** and verify the correct event opens. A test submission writes a real response to the connected form.
6. Set all four Production values, deploy the tested code to Production and check the Register link on gimbalabs.com/sustainabilityhackathon. To pause intake, remove the booking value and redeploy. For an immediate stop, also pause responses in Google Forms.

References: [Apps Script web apps](https://developers.google.com/apps-script/guides/web) · [Vercel environment settings](https://vercel.com/docs/environment-variables/managing-environment-variables)
