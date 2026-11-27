# DataFootprint

A privacy-first dashboard concept for comparing the size of personal-data exports from different companies and finding their official data access and deletion controls.

## What it does

- Provides official account-data and deletion links for Google, Facebook/Meta, Microsoft, Apple, Amazon, and TikTok.
- Lets a person choose downloaded export files and totals their sizes by company.
- Shows a combined total, the number of files measured, and which selected company export is largest.
- Keeps calculations in the browser. It reads file sizes only; it does not open file contents or upload files.
- Clears the in-memory list when the user clears it or closes/reloads the page.

## Important limit

An export's size is **not** the total quantity of data a company has about someone. Exports may omit data or be split across products and files. This prototype cannot inspect a company's servers or verify deletion. A download also does not remove the company's copy. Users should read each company's current instructions and review the consequences before closing an account.

## Try it

Open index.html in a modern browser. Choose **Add export files** under a company after downloading an export from that company's official page. Select one or more files to measure their combined size. No file contents are read.

## Official starting points

- Google: [Download your Google data](https://support.google.com/accounts/answer/3024190) and [delete your Google Account](https://support.google.com/accounts/answer/32046).
- Facebook / Meta: [Download your information](https://www.facebook.com/help/1701730696756992) and [delete your account](https://www.facebook.com/help/delete_account).
- Microsoft: [Privacy dashboard](https://account.microsoft.com/privacy) and [close your account](https://account.live.com/closeaccount.aspx).
- Apple: [Data & Privacy portal](https://privacy.apple.com/).
- Amazon: [Request personal information](https://www.amazon.com/gp/privacycentral/dsar/preview.html) and [account closure instructions](https://digprjsurvey.amazon.com/csad/help/node/GDK92DNLSGWTV6MP).
- TikTok: [Request your data](https://support.tiktok.com/en/account-and-privacy/personalized-ads-and-data/requesting-your-data) and [delete your account](https://support.tiktok.com/en/account-and-privacy/deleting-an-account/delete-your-account).

Some links require sign-in and may vary by country or account type. Account deletion can remove access to services and purchases, and companies may need to retain some records. This project is an informational tool, not legal advice.

## Next ideas

- Add more company guides after verifying their current official pages.
- Add a locally processed export-inspector option that counts file types and dates without transmitting content.
- Make a printable checklist for deletion requests and follow-ups.

## Files

- index.html — the dashboard
- styles.css — the layout and colors
- app.js — company links and local size totals
