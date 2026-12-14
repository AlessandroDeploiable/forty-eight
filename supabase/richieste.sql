-- Richieste dal modulo «Parti adesso» di fortyeightstudio.it
create table if not exists public.richieste (
  id bigint generated always as identity primary key,
  creata timestamptz not null default now(),
  nome text not null check (char_length(nome) between 1 and 80),
  contatto text not null check (char_length(contatto) between 3 and 120),
  attivita text check (char_length(attivita) <= 60),
  serve text check (char_length(serve) <= 60),
  quando text check (char_length(quando) <= 60),
  pagina text check (char_length(pagina) <= 40),
  stato text not null default 'nuova'
);

alter table public.richieste enable row level security;

-- il sito (anon) può solo inserire queste colonne, mai leggere
revoke all on public.richieste from anon, authenticated;
grant insert (nome, contatto, attivita, serve, quando, pagina) on public.richieste to anon;

drop policy if exists "il sito può solo inserire" on public.richieste;
create policy "il sito può solo inserire" on public.richieste
  for insert to anon with check (true);

-- pulizia: via le richieste più vecchie di 12 mesi
create extension if not exists pg_cron;
select cron.schedule('pulizia-richieste', '0 3 * * *',
  $$delete from public.richieste where creata < now() - interval '12 months'$$);
