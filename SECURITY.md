# Animation Studio security policy

Mandatory for every human or AI production. This policy is not a technical sandbox or a guarantee of safety.

- Default to existing vetted dependencies and local assets. Never install a package merely because an AI suggested its name.
- Before any new dependency or update, verify exact package name and publisher against official upstream documentation and registry, source repository, release history, license, known vulnerabilities and install scripts. Check transitive dependencies. If uncertain, stop.
- Present evidence, exact version, reason and risks to the owner; require explicit approval before installation. Pin versions and integrity hashes or lockfiles where supported. Do not execute remote shell scripts or unreviewed addons.
- Test unfamiliar code in an isolated least-privilege environment without secrets or personal files, with network disabled where practical. Review asset loaders and scripts as executable code. Do not bypass security warnings.
- Never commit API keys, tokens, credentials, .env files, paid audio or master renders. Use environment variables or secret storage. Rotate exposed credentials immediately. Never place secrets in browser code or public Pages files.
- Review changes and dependency diffs before merge. Stop on suspicious code or unexpected network requests. Keep a record of approved dependencies and evidence. Existing dependencies are not automatically audited by this policy.
- Report suspected incidents privately to the repository owner; do not post secrets in issues.
