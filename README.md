# Deeno

The open-source AI marketing team. You give the order, and Deeno and the team learn your brand, watch your market, make your reels and slideshows, and check what worked.

> Early days. The website, waitlist and private workspace are in place.

## Structure

| Folder        | What it is                                                    |
| ------------- | ------------------------------------------------------------- |
| `apps/web`    | The public website, waitlist and private workspace            |
| `packages/db` | The Drizzle schema, client and migrations every app can share |

Things that run on their own go in `apps`, and code they share goes in `packages`. Packages are named `@deeno/<folder>`, and use each other through `workspace:*`. Their `tsconfig.json` extends `tsconfig.base.json`.

## Get started

You need [Node 24](https://nodejs.org), [pnpm](https://pnpm.io) and a Postgres database. A free one on [Neon](https://neon.com) is enough.

1. Clone the repository, install, and copy the example settings.

    ```sh
    git clone https://github.com/iamjoaosagi/deeno.run.git
    cd deeno.run
    pnpm install
    cp packages/db/.env.example packages/db/.env
    ```

2. Set `DATABASE_URL` in `packages/db/.env` to your connection string, then create the tables.

    ```sh
    pnpm db:migrate
    ```

3. For workspace access, copy `apps/web/.env.example` to `apps/web/.env.local` and set `BETTER_AUTH_SECRET` to the output of `openssl rand -hex 32`. Set `BETTER_AUTH_URL` to the exact origin you'll open in your browser, including the port. The default is `http://localhost:3000`.

4. Run `pnpm auth:create` to create your account. Start the site and open [the login page](http://localhost:3000/login).

    ```sh
    pnpm dev
    ```

## Workspace access

Better Auth handles email and password sign-in. The waitlist is public and never grants access. The website only exposes sign-in and sign-out. Each private page or action must call `requireUser()` from `apps/web/src/lib/auth.ts` before accessing private data.

Run these commands from the repository root. They use the database owner connection in `packages/db/.env`. An exported `DATABASE_URL` takes precedence.

| Command            | What it does                                                |
| ------------------ | ----------------------------------------------------------- |
| `pnpm auth:create` | Prompts for email, name and a password of 15–128 characters |
| `pnpm auth:list`   | Lists active and revoked accounts                           |
| `pnpm auth:revoke` | Removes the password and signs the user out on every device |

To reset a password, revoke access and run `pnpm auth:create` again with the same email. This preserves the user ID. Creating an account with an active email leaves it unchanged.

Sign-in allows five attempts per IP address per minute. Sessions last seven days unless revoked or signed out earlier. The authentication tests run against an in-memory Postgres database.

## Development

| Command            | What it does                                             |
| ------------------ | -------------------------------------------------------- |
| `pnpm build`       | Builds every app and package                             |
| `pnpm lint`        | Lints every app and package                              |
| `pnpm typecheck`   | Checks the types everywhere                              |
| `pnpm test`        | Runs every test                                          |
| `pnpm format`      | Formats the repository with Prettier                     |
| `pnpm db:generate` | Creates a migration after you edit the schema            |
| `pnpm db:studio`   | Opens a visual editor for the data, such as the waitlist |

To run a command in one place, use a filter: `pnpm --filter @deeno/<folder> <command>`.

To show example videos on the website, put them in `apps/web/public/examples`. Without videos, the section doesn’t show. Git ignores that folder for now.

The website’s images are made from large paintings, which aren’t in git. `pnpm --filter @deeno/web art` downloads them to `apps/web/assets` and makes the images again. To change one, edit it there and run the same command.

## Deploy the website

1. **Create a restricted database login for the website.** After `pnpm db:migrate`, run the following SQL if you're setting up a new database. Choose a long random password.

    ```sql
    create role deeno_web login password 'a-long-random-password';
    grant usage on schema public to deeno_web;
    grant insert on waitlist_signups to deeno_web;
    grant select (id), update (promoting, details) on waitlist_signups to deeno_web;
    ```

2. **Grant access to the auth tables.** Run [the auth grants](packages/db/grants/auth.sql) in the SQL editor as the owner. Existing waitlist installations also need this step after the migration. The website can read login records and manage sessions and rate limits. It cannot create accounts or read waitlist email addresses.

3. **Use the restricted connection string.** Replace the owner login in the connection string with `deeno_web` and its password. To use it locally too, set `DATABASE_URL` in `apps/web/.env.local`.

4. **Configure [Vercel](https://vercel.com).** Set the root directory to `apps/web`. For each environment, set `DATABASE_URL` to the restricted connection string, `BETTER_AUTH_URL` to that deployment's HTTPS origin and `BETTER_AUTH_SECRET` to a separate random secret. Keep the database owner login on the machine that runs migrations and account commands.

## License

Copyright (C) 2026 João Pedro Santiago

The code is free software under the [GNU AGPL](LICENSE), version 3 or later. You can use it, self-host it and change it, including for your business. If you let other people use a modified version over a network, you have to offer them its source code.

The name Deeno, the characters and the artwork are not part of that license. [This is what you can do with them](LICENSE-ARTWORK.md).
