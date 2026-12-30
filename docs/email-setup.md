# Mockup emails

The mockup can send real emails, so people can see what a ministry or AGB would receive. It uses [EmailJS](https://www.emailjs.com/), a service that sends email from a web page.

**Every mockup email goes to one test inbox.** It never goes to the people named on a review. Those people are made up.

## What is set up now

The project settings are in `prototypes/eagency/mandate-review/shared/email/emailSettings.ts`. They send through Sohel's EmailJS account to Sohel's inbox. You do not need to change anything to use the mockup.

Actions that send an email: releasing minutes, submitting a response, submitting an assessment, and **Send due reminders** on the dashboard.

To read the emails without sending any, open the email gallery.

**Send due reminders** can send several emails at once. The free EmailJS plan has a monthly limit, so check your plan before a busy demo.

## Use your own account

1. Create an account at [emailjs.com](https://www.emailjs.com/).
2. Under **Email Services**, add the mailbox that will send the emails. Copy the **Service ID**.
3. Under **Email Templates**, create a template. Fill in only these fields:

   | Field | Value |
   |---|---|
   | To Email | `{{to_email}}` |
   | Subject | `{{subject}}` |
   | Content, in the code editor | `{{{body_html}}}` |

   Use three braces around `body_html`. With two, the email shows HTML code instead of a formatted message.
4. Save the template and copy the **Template ID**.
5. Under **Account**, copy the **Public Key**.
6. In the mockup, select **Email settings** in the header. Enter the three values and your own test inbox, then save.
7. Release a minute in the mockup. The green message should end with "Email sent to the test inbox."

These settings are saved in your browser only, and they win over the project settings. To go back, open the same window, select **Use the project settings**, then **Save**. Do this again if the project settings change later.

To change the settings for everyone, edit `DEFAULT_EMAIL_SETTINGS` in `emailSettings.ts`, run the checks and export again. Files you already shared keep the old settings.

## What is public, and what must never be added

The public key, service ID, template ID and test inbox are in this repo and inside every exported HTML file. EmailJS expects the public key to be visible. It still means that **anyone who has an exported file can send email through the account and use up its limit.** This was accepted for internal demos.

- Never add an EmailJS **private key**, a password or any other secret to this repo.
- Do not post an exported file on a public site.
- If the account is misused, get a new public key in EmailJS, update `emailSettings.ts` and export again.

EmailJS can limit which websites may use the account. A file opened by double-clicking has no website address, so that limit would block the exported files.

## The logo

Email programs do not show images stored inside the message, so the logo needs a web address. The current one is on the eAgency stage site. If someone cannot reach that site, they see the text "Ontario" or an empty space instead. Change **Logo URL** in the email settings if you have a public address for the logo.

## Links in the email

- **Click here to open it** opens the mockup from wherever it was running when the email was sent. For a double-clicked file, that is a path on your computer, so it works only there. Many email programs block it. The path can also show your Windows user name to whoever gets the email.
- **Sign in** opens the eAgency stage site, not the mockup.

## When an email is not sent

The action in the mockup is kept, and the message says why the email failed.

| Message ends with | What to do |
|---|---|
| "This computer is offline." | Connect, then repeat the action on another minute |
| "Email settings are not set up." | Fill in all three IDs and the test inbox |
| Something else | It comes from EmailJS. Usually an ID is wrong, the limit is used up, or the network blocks `api.emailjs.com` |

If the mockup says the email was sent but nothing arrives, check the junk folder and the history page in EmailJS.

## Change an email

- Wording, English and French: `shared/email/emailContent.ts`
- Layout, greeting and legal notices: `shared/email/renderEmail.ts`

The gallery and the real emails use the same files, so they always match. An email can be at most 50 KB, and a test checks this. French wording needs a review by a translator before it is used in the product.

The checks never send a real email. They use a pretend email service.

## This is not how the product will send email

In eAgency, the server sends the emails and a scheduled job sends the reminders. EmailJS and the **Send due reminders** button exist only in the mockup.
