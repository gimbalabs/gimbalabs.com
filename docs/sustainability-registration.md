# Sustainability Hackathon registration

The registration page lives at `/sustainabilityhackathon/register`. Register always opens the form. Each valid submission calls the API. Only a confirmed Google Forms save displays success. If the bridge is unavailable, the form keeps answers in the current tab for a manual retry. In Google Forms → Responses, check that the Sheets icon opens the intended registration spreadsheet. Rebuild after changing settings. Leave the interest form and its deployment untouched.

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

3. Deploy after setting both variables. This opens registration. To pause submissions, turn off responses in Google Forms.

## 3. Verify registration

1. Visit /sustainabilityhackathon and select Register. Use a clearly labeled test project and an email you control.
2. Check the agreement and privacy links, then submit once if you agree. This writes a real response.
3. Verify the confirmation and check Google Forms → Responses → Individual for the expense lines and agreement.
4. Confirm the scheduling button is disabled until a link is available. No email is sent.
5. When ready, set bookingUrl in src/pages/sustainabilityhackathon/register.tsx to the public event link, redeploy and test the scheduling button.
