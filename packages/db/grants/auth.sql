-- Provisioning and revocation run separately, with the database owner's login.
grant select on public.users, public.accounts to deeno_web;
grant select, insert, update, delete on public.sessions, public.rate_limits to deeno_web;
