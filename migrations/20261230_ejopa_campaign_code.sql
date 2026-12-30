-- EJOPA (Eclipse Jet Owners and Pilots Association) member benefit
-- Dedicated page: https://www.planewx.ai/ejopa
-- Apply in Supabase SQL editor (or migration runner) if the row is not present yet.
-- Visit recording validates against campaign_codes.active.

INSERT INTO campaign_codes (code, name, greeting, active, utm_source, utm_medium, utm_campaign)
VALUES (
  'EJOPA',
  'EJOPA member benefit',
  'Welcome, EJOPA members',
  true,
  'ejopa',
  'partner',
  'ejopa-members'
)
ON CONFLICT (code) DO UPDATE SET
  name = EXCLUDED.name,
  greeting = EXCLUDED.greeting,
  active = true,
  utm_source = EXCLUDED.utm_source,
  utm_medium = EXCLUDED.utm_medium,
  utm_campaign = EXCLUDED.utm_campaign;
