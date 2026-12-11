// Vercel Routing Middleware: runs before the cache on every request it matches.
// Visitors in Pakistan get the home page without the earnings stat; everyone
// else, including search engines, gets the normal page. See src/pages/home-pk/.
import { geolocation, next, rewrite } from '@vercel/functions';

export const config = { matcher: ['/'] };

export default function middleware(request: Request) {
  if (geolocation(request).country === 'PK') {
    return rewrite(new URL('/home-pk/', request.url));
  }
  return next();
}
