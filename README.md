# Deeno

The open-source AI marketing team. You give the order, and Deeno and the team learn your brand, watch your market, make your reels and slideshows, and check what worked.

> Early days. Only the website and its waitlist exist so far.

## Structure

| Folder        | What it is                                                    |
| ------------- | ------------------------------------------------------------- |
| `apps/web`    | The website and the waitlist for Deeno Cloud                  |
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

3. Open the website on http://localhost:3000.

    ```sh
    pnpm dev
    ```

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

1. **Create a login for the website.** It only adds signups to the waitlist, so don't give it your main login. Run this in your database's SQL editor, after `pnpm db:migrate`, with a long random password:

    ```sql
    create role deeno_web login password 'a-long-random-password';
    grant usage on schema public to deeno_web;
    grant insert on waitlist_signups to deeno_web;
    grant select (id), update (promoting, details) on waitlist_signups to deeno_web;
    ```

    This login can't read or change the email addresses, and can't delete anything.

2. **Put it in a connection string**: yours, with `deeno_web` and its password in place of your own. To use it on your machine too, save it as `DATABASE_URL` in `apps/web/.env.local`.

3. **Import the repository** on [Vercel](https://vercel.com), set the root directory to `apps/web`, and add `DATABASE_URL` to the environment variables.

## License

Copyright (C) 2026 João Pedro Santiago

The code is free software under the [GNU AGPL](LICENSE), version 3 or later. You can use it, self-host it and change it, including for your business. If you let other people use a modified version over a network, you have to offer them its source code.

The name Deeno, the characters and the artwork are not part of that license. [This is what you can do with them](LICENSE-ARTWORK.md).
