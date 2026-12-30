\# Security Policy

\## Reporting a Vulnerability

Please do not report security vulnerabilities through public GitHub Issues or Pull Requests.

If you discover a potential vulnerability, use GitHub's \*\*Private Vulnerability Reporting\*\* feature:

1\. Open the Shadow API repository on GitHub.

2\. Navigate to the \*\*Security\*\* tab.

3\. Select \*\*Report a vulnerability\*\*.

4\. Submit your report privately.

Please include the following information:

\- A description of the vulnerability.

\- Steps to reproduce it.

\- Potential impact.

\- Any suggested mitigation, if available.

Please allow reasonable time for investigation and remediation before publicly disclosing a vulnerability.

The repository maintainer will review the report and coordinate an appropriate response.

\## Security Practices

Contributors and maintainers should follow these practices:

\- Never commit credentials, API keys, tokens, passwords, or private keys.

\- Validate untrusted input at application boundaries.

\- Avoid exposing internal stack traces or sensitive information to API clients.

\- Never execute arbitrary user-provided JavaScript.

\- Avoid logging secrets or sensitive request data.

\- Keep project dependencies updated and review security advisories.

\- Use environment variables for local configuration and keep `.env` files out of version control.
