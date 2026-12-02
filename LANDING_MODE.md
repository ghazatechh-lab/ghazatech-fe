# Public company landing page

The default website mode is `landing`. All frontend paths, including shop, product, cart, login, account, repair, warranty and CRM, display only the company landing page and normalize the URL to `/`. The existing application, routes, components and assets remain intact. The landing page does not mount storefront providers or call the backend.

## Deployment (Vercel)
Set `VITE_SITE_MODE=landing` in the Production environment and redeploy. If the variable is absent, landing mode is also used. Check `/`, `/shop`, `/cart`, `/login`, `/crm` and an unknown URL in a private browser window.

## Restore full application for development
Set `VITE_SITE_MODE=ecommerce` in `.env.local` and restart Vite. For a hosted development/preview deployment, set the same variable in that deployment environment and rebuild. To restore the public storefront later, set it in Production and redeploy. Vite variables are build-time settings, not secrets.

## Scope
This is a frontend visibility restriction, not backend access control. Existing API/media rewrites and backend authentication are unchanged. If APIs or admin services must also be inaccessible publicly, configure server-side access controls separately.
