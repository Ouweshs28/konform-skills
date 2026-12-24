-- Runs every night (see the privacy notice: declined requests 6 months, stays 5 years for tax records)
DELETE FROM booking WHERE status = 'declined' AND departure < now() - INTERVAL '6 months';
DELETE FROM booking WHERE status = 'stayed' AND departure < now() - INTERVAL '5 years';
