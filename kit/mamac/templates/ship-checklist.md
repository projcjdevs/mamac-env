# Ship checklist (QA uses this for every release)

## Works
- [ ] Every acceptance criterion of the milestone passes when used like a real user would
- [ ] The main flow works from a clean start (fresh install, empty database)
- [ ] Errors are shown to the user in plain words; nothing crashes silently

## Safe
- [ ] No secrets in the code, logs or build output
- [ ] Input is validated; auth and permissions checked on the server
- [ ] Dependencies have no known critical vulnerabilities

## Ready
- [ ] README explains how to run it, with commands that work
- [ ] Tests pass in CI; build is reproducible
- [ ] Accessible basics: labels, keyboard use, readable contrast
- [ ] Performance is acceptable on a normal laptop and phone
