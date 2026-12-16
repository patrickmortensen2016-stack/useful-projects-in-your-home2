RECYCLE ELECTRONICS MAKER — OFFLINE iPHONE WEB APP

FILES
- index.html: self-contained app with all 1,000 generated project ideas embedded
- app.js, projects.json: readable source copies; index.html does not fetch them
- manifest.webmanifest, sw.js, icons: install/offline support
- .nojekyll: tells GitHub Pages to serve the files without Jekyll processing

OPEN DIRECTLY
You can open index.html directly and the full project list, search and filters will work without a server.
Keep the icons beside it if you want the app icon and home-screen artwork to load.

IMPORTANT ABOUT OFFLINE USE
This is an installable PWA. iPhone Safari requires the app to be served from a secure HTTPS website
for service-worker installation and reliable offline caching. A ZIP opened directly from Files is
not the same as an installed offline PWA.

PUBLISH ON GITHUB PAGES
1. Create a new GitHub repository.
2. Upload every file from this folder into the repository root, including .nojekyll.
3. In the repository, open Settings -> Pages.
4. Under Build and deployment, choose Deploy from a branch.
5. Choose the main branch and /(root), then save.
6. Open https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/

No build command, package install or server-side code is needed. All app paths are relative, so the app works
at a GitHub project address such as /my-repository/ as well as at a custom domain.

INSTALL ON IPHONE
1. Open your published GitHub Pages address in Safari while online.
2. Wait for the project list to load once.
3. Tap Share -> Add to Home Screen -> Add.
4. Open the Home Screen app once while online. The service worker caches the app and database.
5. Test by enabling Airplane Mode and reopening the Home Screen app.

The project library, search and filters work offline after caching.
External Google/GitHub/Instructables links require internet.

SAFETY
Only reuse intact, low-voltage parts with adult supervision. Do not dismantle mains-powered appliances,
chargers, power supplies, microwaves, CRT displays or devices with potentially charged capacitors.
Generated project combinations are ideas, not tested instructions. Check datasheets and component
compatibility before connecting anything.
