# Ativar login e sincronização do Planner

O formulário **Entrar** usa Supabase Auth. O projeto ainda precisa de uma instância Supabase para que contas reais funcionem; sem configuração, os dados continuam disponíveis no navegador e o formulário explica o que falta.

## 1. Criar o projeto

1. Crie um projeto em [supabase.com](https://supabase.com) e aguarde a inicialização.
2. Em **Project Settings → API**, copie o **Project URL** e a **publishable key** (ou a chave `anon` legada).
3. Em **Authentication → URL Configuration**, configure a URL do site e os redirects usados pelo planner (por exemplo, a URL publicada da aplicação e a URL local de desenvolvimento).
4. Se o projeto exigir confirmação de e-mail, mantenha-a habilitada; a tela do planner informa que é preciso confirmar o endereço antes do primeiro login.

## 2. Configurar o navegador

Preencha `js/supabase-config.js`:

```js
window.PLANNER_AUTH_CONFIG = {
  url: 'https://SEU-PROJETO.supabase.co',
  anonKey: 'SUA_PUBLISHABLE_KEY'
};
```

A chave publishable/anon foi projetada para uso no cliente, mas o acesso aos dados é limitado pelas políticas RLS abaixo. **Nunca** coloque uma chave `service_role` ou senha de banco no JavaScript.

## 3. Criar a tabela de sincronização

No **SQL Editor** do Supabase, execute:

```sql
create table if not exists public.planner_data (
  user_id uuid primary key references auth.users(id) on delete cascade,
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.planner_data enable row level security;

create policy "Each user manages their own planner"
on public.planner_data
for all
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);
```

Depois, ao entrar ou criar conta no planner, o payload completo do planner é salvo numa linha por usuário. Alterações são sincronizadas automaticamente; a chave estrangeira e a política RLS impedem que uma conta leia ou altere a linha de outra.

## Observações

- A senha é enviada somente aos endpoints HTTPS do Supabase Auth; o planner não a salva.
- A sessão usa access/refresh tokens do Supabase no armazenamento local do navegador. Use sempre HTTPS em produção e mantenha a chave `service_role` exclusivamente no servidor.
- Enquanto `js/supabase-config.js` estiver vazio, **Entrar** mostra a configuração pendente; não simula uma conta nem autentica localmente.
