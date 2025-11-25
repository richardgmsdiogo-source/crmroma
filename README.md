# CRM da Empresa (React + Vite + Supabase)

Aplicativo web de CRM simples para uso interno, com autenticação, cadastro de contatos, negócios e atividades.

## Tecnologias

- React + Vite
- React Router
- Supabase (Auth + Banco de dados)
- CSS simples

## Como rodar

1. Instale o Node.js (versão LTS).
2. Descompacte este projeto.
3. Dentro da pasta, rode:

```bash
npm install
npm run dev
```

4. Crie um projeto no Supabase e configure as variáveis no arquivo `.env.local`:

```bash
VITE_SUPABASE_URL=https://SEU-PROJETO.supabase.co
VITE_SUPABASE_ANON_KEY=SEU_ANON_KEY
```

5. Crie as tabelas básicas no Supabase (SQL aproximado):

```sql
create table public.contatos (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  email text,
  telefone text,
  empresa text,
  cargo text,
  origem text,
  criado_em timestamp with time zone default now()
);

create table public.negocios (
  id uuid primary key default gen_random_uuid(),
  titulo text not null,
  valor numeric,
  etapa text,
  responsavel text,
  contato_id uuid references public.contatos(id),
  previsao_fechamento date,
  criado_em timestamp with time zone default now()
);

create table public.atividades (
  id uuid primary key default gen_random_uuid(),
  tipo text not null,
  descricao text,
  data date,
  status text,
  responsavel text,
  contato_id uuid references public.contatos(id),
  negocio_id uuid references public.negocios(id),
  criado_em timestamp with time zone default now()
);
```

6. Ative o email/password Auth no Supabase e crie usuários por lá.

Depois disso, você já consegue usar o CRM internamente.
