/*
# Lock down contact_inquiries

The original migration let ANY signed-in Supabase user (role `authenticated`) read, edit and delete
every inquiry. With sign-ups enabled, anyone could register and download all client requests.

1. Security
- Drop the authenticated SELECT / UPDATE / DELETE policies. Inquiries are read in the Supabase
  dashboard or by the notify-inquiry Edge Function, both of which use the service role and bypass RLS.
- Keep anon/authenticated INSERT so the public form keeps working, but require consent.

2. Abuse limits
- Length limits on every text column so the public endpoint cannot be used to store junk.
*/

DROP POLICY IF EXISTS "authenticated_select_inquiries" ON contact_inquiries;
DROP POLICY IF EXISTS "authenticated_update_inquiries" ON contact_inquiries;
DROP POLICY IF EXISTS "authenticated_delete_inquiries" ON contact_inquiries;

DROP POLICY IF EXISTS "anon_insert_inquiries" ON contact_inquiries;
CREATE POLICY "anon_insert_inquiries"
ON contact_inquiries FOR INSERT
TO anon, authenticated
WITH CHECK (consent_given = true);

ALTER TABLE contact_inquiries
  ADD CONSTRAINT contact_inquiries_name_len CHECK (char_length(name) BETWEEN 1 AND 200),
  ADD CONSTRAINT contact_inquiries_company_len CHECK (company IS NULL OR char_length(company) <= 200),
  ADD CONSTRAINT contact_inquiries_contact_len CHECK (char_length(email_or_phone) BETWEEN 3 AND 200),
  ADD CONSTRAINT contact_inquiries_area_len CHECK (area_of_interest IS NULL OR char_length(area_of_interest) <= 200),
  ADD CONSTRAINT contact_inquiries_description_len CHECK (char_length(description) BETWEEN 1 AND 5000),
  ADD CONSTRAINT contact_inquiries_lang_valid CHECK (lang IN ('uk', 'en'));
