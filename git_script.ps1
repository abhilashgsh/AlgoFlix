$GitExe = "C:\Program Files\Git\cmd\git.exe"

& $GitExe add .gitignore package.json package-lock.json README.md
& $GitExe commit -m "chore: initial project setup and ignore files"

& $GitExe add server/package.json server/package-lock.json server/index.js
& $GitExe commit -m "feat(server): initialize express backend setup"

& $GitExe add server/models server/prisma
& $GitExe commit -m "feat(server): setup database models and schema"

& $GitExe add server/controllers
& $GitExe commit -m "feat(server): implement core api controllers"

& $GitExe add server/routes server/middleware
& $GitExe commit -m "feat(server): configure api routes and authentication middleware"

& $GitExe add client/package.json client/package-lock.json client/vite.config.js client/index.html client/eslint.config.js client/.gitignore client/README.md
& $GitExe commit -m "feat(client): initialize react vite application"

& $GitExe add client/src/main.jsx client/src/App.jsx client/src/index.css client/src/App.css client/public client/src/assets
& $GitExe commit -m "feat(client): setup global styles and app entry"

& $GitExe add client/src/components
& $GitExe commit -m "feat(client): develop reusable ui components"

& $GitExe add client/src/pages
& $GitExe commit -m "feat(client): implement application pages and routing"

& $GitExe add client/src/context client/src/hooks client/src/utils client/src/data client/src/store client/src/api
& $GitExe commit -m "feat(client): add application logic, state, and utilities"

& $GitExe add .
& $GitExe commit -m "chore: final integrations and project refinements"

& $GitExe branch -M main
& $GitExe remote add origin https://github.com/abhilashgsh/AlgoFlix.git
& $GitExe push -u origin main --force
