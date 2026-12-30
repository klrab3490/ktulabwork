-- replace SHR21CS125 with your own username (run these as a DBA user such as SYSTEM)

-- granting and revoking create table permission
GRANT CREATE TABLE TO SHR21CS125;
REVOKE CREATE TABLE FROM SHR21CS125;

-- granting and revoking session permission
GRANT CREATE SESSION TO SHR21CS125;
REVOKE CREATE SESSION FROM SHR21CS125;

-- granting the SYSDBA administrative privilege (must be run as SYS)
GRANT sysdba TO SHR21CS125;
