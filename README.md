# VIBE CODER | Sheets + Gmail

This is a local demonstration for one trusted laptop. It needs Node.js 24, local n8n, internet and your Google authorization. No custom API server, database setup, Apps Script or AI key is required. The browser app has no login protection. Keep it on localhost and use fictional student details for tests.

## 1. Prepare your sheet and workflow

1. Extract to a new folder such as C:\VipeSheets. Install Node.js 24 LTS from https://nodejs.org/.
2. Open https://sheets.new and keep the spreadsheet private. Rename its first **tab** to Enquiries. Open n8n/Headers.txt in Notepad, copy the single tab-separated line, click A1 once and paste. Check that A1 is EnquiryID and P1 is FollowUpSentUTC (16 headers). Leave these headers unchanged. Create a second tab named `Demos` with headers: `DemoID`, `CreatedUTC`, `Student`, `Phone`, `Course`, `Date`, `Time`, `Counselor`, `Mode`, `MeetingLink`, `Status`. Use a separate tab for reports.
3. Double-click 1-Configure.cmd. Paste the spreadsheet link, press Enter, then enter your own email and press Enter. This makes n8n/Ready.json locally in test mode. It never asks for passwords. Do not share the generated file.
4. Double-click Start-Windows.cmd. Leave both terminals open. First run downloads dependencies. If n8n is already running on port 5678, use npm ci then npm run dev instead. For non-Windows, run node Configure.mjs, npm ci and npm run dev. In another terminal run N8N_LISTEN_ADDRESS=127.0.0.1 npx --legacy-peer-deps --yes n8n@2.50.15 start.
5. Visit http://localhost:5678 and complete local owner setup if needed. Create a workflow and use Import from File to open n8n/Ready.json. It includes two separate branches. The upper one keeps demo booking summaries. The lower one handles student enquiries. The original vipe.json is an unconfigured template.

## 2. Authorize Google once in n8n

If you already have Google Sheets and Gmail OAuth credentials in n8n, select them directly and skip the Cloud setup.

1. Go to https://console.cloud.google.com/ and select or create a project. Under APIs & Services > Library enable Google Sheets API, Google Drive API and Gmail API.
2. In Google Auth Platform set up branding and audience. For an external app in testing, add the Google account you will connect as a test user. Student recipients do not sign in.
3. In n8n open Find ID and create a Google Sheets OAuth2 credential. Copy its displayed OAuth Redirect URL. In Google Cloud create an OAuth client of type Web application and add this exact URL under Authorized redirect URIs.
4. Enter the client ID and secret only in the n8n credential dialog. Sign in with the account that can edit the sheet. Use that Sheets credential on **Find ID**, **Save before sending** and **Record sent**. Keep the spreadsheet ID expression and tab name. If n8n asks to refresh columns, verify the 12 headers and EnquiryID matching column on both writes.
5. In **Email student**, create a Gmail OAuth2 credential using the same OAuth client. Register its redirect URL too if different. Sign in with the desired sender. Review the requested permissions. Save and Publish the workflow. OAuth in testing may require reconnection.
6. Official walkthrough with screenshots and troubleshooting: https://docs.n8n.io/integrations/builtin/credentials/google/oauth-single-service/

## 3. Test, then enable student email

Open http://localhost:3000/student/enquiry in the same laptop browser. Use localhost exactly. Submit a sample name, a sample phone and your own address after ticking the permission box. Look for a sheet row with Mode TEST, MailStatus SENT, a GmailID and a [TEST] message in the configured inbox. TEST still writes the entered data to the actual sheet. It sends only to the configured test inbox.

Once checked, open **Setup and validate** in n8n. Change only the line const live = false; to const live = true; and publish again. Submit a fresh enquiry with your own email to confirm LIVE routing. Do not rerun Configure or reimport the template for this step. The new confirmation includes the name, course, reference and a reply invitation. SENT means accepted by Gmail, not guaranteed inbox delivery. FollowUpUTC is 24 hours after submission. It does not trigger a second email.

## Delivery and recovery

- The form saves locally first. n8n checks the ID, writes SENDING to the sheet, sends the email and records SENT plus the Gmail message ID. The same successful ID is skipped on retry. A new form submission gets a new ID. Multiple devices or concurrent n8n executions are not guaranteed exactly-once delivery.
- If n8n is offline, restart it and use Retry on the notification or http://localhost:3000/admin/settings. Retry uses the original snapshot, including the original email. Do not change modes with events pending. A retry with no matching sheet row starts a fresh attempt.
- If the sheet says SENDING, search Gmail Sent for the enquiry ID before doing anything else. If already sent, mark MailStatus SENT manually and retry to clear the queue. Only if confirmed unsent, fix credentials or quota, set MailStatus to RETRY, then click Retry. Never retry the Gmail node by itself. Resolve conflicting or duplicate sheet rows before retrying.
- Admin-created enquiries and status updates sync to the `Enquiries` sheet via `/webhook/vipe-status-v2`. Deleting a local entry does not erase Google data or recall sent mail. Demo bookings log to the `Demos` tab via `/webhook/vipe-demo-v2`. An hourly schedule checks `FollowUpUTC` and sends a 24-hour follow-up email. Optional Discord/Slack alerts can be enabled by setting `teamWebhookUrl` in **Setup and validate**. The original AI screens use sample data.
- This app stores personal details in the browser, including queued payloads. n8n processes them locally and Google receives them. Keep the sheet, n8n and browser private. Do not expose these webhooks publicly or use a shared student workstation. Both programs must be running for immediate processing.
- Run node tests/workflow.cjs for offline logic tests. No credentials needed.
