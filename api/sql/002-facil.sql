-- Marca as cartas que aparecem no modo fácil.
alter table cartas add column if not exists facil boolean not null default false;
