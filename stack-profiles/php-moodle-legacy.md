# Stack Profile: PHP 8.2+ / Moodle / Legacy Managed Hosting

**Profile ID:** `php-moodle-legacy`  
**Use When:** Project runs PHP 8.2+ on Moodle or non-atomic FTP/FTPS/shared hosting with cached classmaps.

---

## Mandatory Runtime & Deploy-Window Shields
1. **Frozen Core / `version.php` Lock:** Never edit core framework files or bump `version.php` when production DB constraints forbid automated core upgrades; use versioned custom migrations instead.
2. **Stale Classmap / Deploy-Window `require_once` Shield:** When adding new PHP traits or co-located domain submodules, add explicit `require_once(__DIR__ . '/...')` in the host class/entrypoint so live requests never crash with `Trait/Class not found` during non-atomic FTPS uploads before `purge_all_caches()` runs.
3. **No `const` Inside PHP Traits:** Keep all `public/private const` declarations directly on the host class (100% compatible across PHP 8.0–8.4 and static analyzers).
4. **Superglobal & Namespace Audit:** After extracting procedural code into class methods, verify every method declares all used superglobals (`global $DB, $USER, $CFG, $PAGE, $OUTPUT;`) and prefixes root classes (`\moodle_url`, `\context_user`, `\Throwable`, `\stdClass`).
5. **Strict SQL Mode:** Explicitly supply `NOT NULL` timestamp/default columns on `insert_record` calls.
6. **Production PHP Parser Check:** Lint all modified PHP files against the exact production PHP version (`php -l`) and test inside the local container both *before* and *after* cache purge.
