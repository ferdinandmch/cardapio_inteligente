create table if not exists public.restaurants (
  id bigint generated always as identity primary key,
  name text not null,
  slug text not null unique,
  whatsapp_phone text not null,
  menu_status text not null default 'published',
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint restaurants_menu_status_check
    check (menu_status in ('published', 'temporarily_unavailable'))
);

create table if not exists public.categories (
  id bigint generated always as identity primary key,
  restaurant_id bigint not null references public.restaurants(id) on delete cascade,
  name text not null,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.menu_items (
  id bigint generated always as identity primary key,
  category_id bigint not null references public.categories(id) on delete cascade,
  name text not null,
  description text,
  price numeric(10,2) not null,
  image_url text,
  is_available boolean not null default true,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint menu_items_price_check check (price >= 0)
);

create index if not exists categories_restaurant_id_idx
  on public.categories (restaurant_id);

create index if not exists categories_public_order_idx
  on public.categories (restaurant_id, is_active, sort_order, name);

create index if not exists menu_items_category_id_idx
  on public.menu_items (category_id);

create index if not exists menu_items_public_order_idx
  on public.menu_items (category_id, is_active, sort_order, name);

create index if not exists restaurants_active_slug_idx
  on public.restaurants (slug)
  where is_active = true;
