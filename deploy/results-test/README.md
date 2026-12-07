# Results test site

A separate copy of the exam results pages for testers, with its own database, accounts and address. **Made-up students only: never upload a real results file here.** The live website, its database and its pm2 app are not used or changed. (Building the pages reads the public committee and department lists from ksrmce.ac.in, as any visitor can.)

1. The workflow **Results test bundle** builds `resultstest.zip`, installs it on a clean machine, runs the whole results flow, upgrades it and removes it. Use a bundle only from a green run.
2. Copy the zip to the server, then as root:

```bash
cd /opt && rm -rf resultstest-next
python3 -m zipfile -e resultstest.zip resultstest-next
cd resultstest-next && sha256sum -c SHA256SUMS --quiet && echo FILES-OK
bash up.sh
```

The same commands upgrade it later; what testers entered stays. `cat /opt/resultstest/accounts.txt` shows the testers' accounts. `bash /opt/resultstest/down.sh` removes everything.

It needs about 1.2 GB of free memory to start, and is limited to 0.9 GB.
