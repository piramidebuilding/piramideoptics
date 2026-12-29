# Pirámide Optics website

Plain HTML site for piramideoptics.com, hosted on Netlify. Everything visitors see is in `public`. There is no build step.

Quote requests use Netlify Forms. The hidden form named `quote` near the top of `public/index.html` tells Netlify which fields to accept, so any field added to the visible form must be added there and in the submit script too.

## Setup

1. Import this repository in Netlify and deploy. `netlify.toml` holds the settings.
2. In the project, open Manage (the sliders icon), search for Forms and make sure form detection is on, then redeploy. Detection only applies to deploys made after it is on.
3. Under Forms, Submission notifications, add an email notification to piramideoptics@gmail.com for the `quote` form.
4. Send a test request with a photo from the live site.
5. Add piramideoptics.com under domain management and set the DNS records Netlify shows.
