import { getDb, closeDb } from '../server/db.mjs';

const statements = [
  `CREATE TABLE IF NOT EXISTS gims_local_admins (
    id CHAR(36) PRIMARY KEY,
    email VARCHAR(254) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    password_changed_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
  `CREATE TABLE IF NOT EXISTS gims_career_jobs (
    id CHAR(36) PRIMARY KEY,
    job_role VARCHAR(160) NOT NULL,
    department VARCHAR(160) NOT NULL,
    years_of_experience VARCHAR(120) NOT NULL,
    qualification TEXT NOT NULL,
    job_location VARCHAR(240) NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    deleted_at DATETIME NULL
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
  `CREATE TABLE IF NOT EXISTS gims_career_applications (
    id CHAR(36) PRIMARY KEY,
    reference VARCHAR(48) NOT NULL UNIQUE,
    submission_id CHAR(36) NOT NULL UNIQUE,
    payload_hash CHAR(64) NOT NULL,
    job_id CHAR(36) NOT NULL,
    job_snapshot JSON NOT NULL,
    full_name VARCHAR(160) NOT NULL,
    email VARCHAR(254) NOT NULL,
    contact_number VARCHAR(60) NOT NULL,
    current_location VARCHAR(240) NOT NULL,
    cv_filename VARCHAR(240) NOT NULL,
    cv_mime VARCHAR(120) NOT NULL,
    cv_size INT NOT NULL,
    cv_data LONGBLOB NOT NULL,
    email_status VARCHAR(20) NOT NULL DEFAULT 'pending',
    email_attempts INT NOT NULL DEFAULT 0,
    email_sent_at DATETIME NULL,
    email_locked_at DATETIME NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_career_app_job (job_id),
    INDEX idx_career_app_created (created_at)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
  `CREATE TABLE IF NOT EXISTS gims_admin_sessions (
    token_hash CHAR(64) PRIMARY KEY,
    open_id VARCHAR(191) NOT NULL,
    csrf_token CHAR(64) NOT NULL,
    expires_at DATETIME NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_admin_session_expiry (expires_at)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
  `CREATE TABLE IF NOT EXISTS gims_career_rate_limits (
    bucket_key CHAR(64) PRIMARY KEY,
    attempts INT NOT NULL DEFAULT 0,
    window_start DATETIME NOT NULL,
    expires_at DATETIME NOT NULL
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
  `CREATE TABLE IF NOT EXISTS gims_diagnostic_enquiries (
    id CHAR(36) PRIMARY KEY,
    reference VARCHAR(48) NOT NULL UNIQUE,
    submission_id CHAR(36) NOT NULL UNIQUE,
    payload_hash CHAR(64) NOT NULL,
    enquiry_type VARCHAR(20) NOT NULL,
    full_name VARCHAR(160) NOT NULL,
    email VARCHAR(254) NOT NULL,
    mobile VARCHAR(60) NOT NULL,
    whatsapp VARCHAR(60) NOT NULL,
    dob VARCHAR(20) NOT NULL,
    service VARCHAR(160) NOT NULL,
    preferred_date VARCHAR(20) NOT NULL,
    time_slot VARCHAR(40) NOT NULL,
    referral_source VARCHAR(40) NOT NULL,
    referrer_name VARCHAR(160) NOT NULL DEFAULT '',
    referrer_organization VARCHAR(240) NOT NULL DEFAULT '',
    details TEXT NOT NULL,
    prescription_filename VARCHAR(240) NULL,
    prescription_mime VARCHAR(120) NULL,
    prescription_size INT NULL,
    prescription_data LONGBLOB NULL,
    email_status VARCHAR(20) NOT NULL DEFAULT 'pending',
    email_attempts INT NOT NULL DEFAULT 0,
    email_sent_at DATETIME NULL,
    email_locked_at DATETIME NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_diagnostic_created (created_at),
    INDEX idx_diagnostic_type (enquiry_type)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`
];
try {
  for (const statement of statements) await getDb().query(statement);
  console.log('Careers database tables ready; no jobs or applications were seeded.');
} catch {
  console.error('Careers migration failed. Check database connectivity and permissions.');
  process.exitCode = 1;
} finally { await closeDb(); }
