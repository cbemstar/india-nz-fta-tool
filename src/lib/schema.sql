create table if not exists sources (
  id text primary key,
  title text not null,
  url text not null,
  source_type text not null,
  claim text not null,
  last_verified text not null
);

create table if not exists products (
  id text primary key,
  name text not null,
  category text not null,
  family text not null,
  materials text not null,
  intended_use text not null,
  buyer_persona text not null,
  hs_code_india text not null,
  hs_code_nz text not null,
  hs_confidence integer not null,
  current_duty_rate real not null,
  future_fta_duty_rate real not null,
  fta_readiness text not null,
  fta_note text not null,
  biosecurity_risk integer not null,
  compliance_risk integer not null,
  margin_score integer not null,
  shipping_score integer not null,
  supplier_score integer not null,
  demand_score integer not null,
  competition_score integer not null,
  sustainability_score integer not null,
  marketing_fit_score integer not null,
  founder_fit_score integer not null,
  risk_level text not null,
  decision text not null,
  compliance_note text not null,
  moat_angle text not null,
  market_channels text not null,
  supplier_search_keywords text not null,
  source_ids text not null,
  estimated_unit_cost_nzd real not null,
  estimated_sell_price_nzd real not null,
  overall_score real not null
);

create index if not exists idx_products_decision on products(decision);
create index if not exists idx_products_risk_level on products(risk_level);
create index if not exists idx_products_category on products(category);
create index if not exists idx_products_overall_score on products(overall_score desc);
