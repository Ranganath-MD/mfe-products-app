## MFE 

## Vercel deployment

Deploy each app as a separate Vercel project:

1. Create one project for `apps/products`, one for `apps/cart`, and one for `apps/host`.
2. Set the root directory of each Vercel project to its app directory.
3. Deploy the products and cart remotes first.
4. Set these environment variables on the host project:
   - `VITE_PRODUCTS_REMOTE_URL=https://<products-domain>/remoteEntry.js`
   - `VITE_CART_REMOTE_URL=https://<cart-domain>/remoteEntry.js`
5. Redeploy the host so the remote URLs are included in its production bundle.