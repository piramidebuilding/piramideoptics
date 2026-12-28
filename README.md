# Pirámide Optics website

Plain HTML site for piramideoptics.com, with one function (`api/quote.js`) that emails quote requests.

## Going live

1. Import this repository in Vercel. Framework preset: Other. Leave the build settings empty.
2. Create a Resend account at resend.com using piramideoptics@gmail.com. Its test sender only delivers to the account's own address.
3. Create an API key there with sending access.
4. In Vercel, open the project's environment variables and add `RESEND_API_KEY`. Never put the key in this repository.
5. Redeploy, then send yourself a request with a photo from the live site. Check spam too.
6. In the Vercel project's domain settings, add `piramideoptics.com` and `www.piramideoptics.com`, then add the DNS records it shows wherever the domain was bought.

## Later

Verify piramideoptics.com in Resend and set `QUOTE_FROM` to an address on it, such as `Pirámide Optics <quotes@piramideoptics.com>`. This makes delivery more dependable. `QUOTE_TO` changes the inbox that receives requests.
