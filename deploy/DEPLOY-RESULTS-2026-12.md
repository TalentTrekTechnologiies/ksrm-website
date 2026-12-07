# Exam results on ksrmce.ac.in

Branch `feature/exam-results`. Adds three tables, three permissions and the role **Exam Results**. Nothing existing is changed or removed.

## 0. Look first (changes nothing)

```bash
cd /var/www/ksrm && git branch --show-current && git log -1 --oneline && git status --short | grep -v '^??' | head
git fetch origin && git merge-base --is-ancestor HEAD origin/feature/exam-results && echo SAFE-TO-SWITCH
free -m; df -h / | tail -1; pm2 list
grep -h NEXT_PUBLIC_API_URL frontend/.env* 2>/dev/null
```

Go on only if it prints `SAFE-TO-SWITCH` and `git status` shows no changed files. Otherwise the server has work that is not in this branch: stop and sort that out first.

## 1. Back up

```bash
sudo -u postgres pg_dump ksrm_db | gzip > ~/ksrm_db_before_results_$(date +%F_%H%M).sql.gz
ls -lh ~/ksrm_db_before_results_*.gz          # must not be 0 bytes
cp -a /var/www/ksrm/out /var/www/ksrm/out.before-results
git -C /var/www/ksrm rev-parse HEAD > ~/ksrm_before_results.commit
```

## 2. The key for dates of birth (once)

```bash
cd /var/www/ksrm/backend
grep -q '^RESULTS_DOB_KEY=' .env || echo "RESULTS_DOB_KEY=$(openssl rand -hex 32)" >> .env
chmod 600 .env
```

Never change it after a result is uploaded: every student would be refused until the files are uploaded again. Keep a copy with the server's other secrets. Never send it by chat or mail.

## 3. Backend

```bash
cd /var/www/ksrm && git checkout feature/exam-results && git pull
cd backend && npm ci && npx prisma migrate deploy && npm run build && pm2 restart ksrm-api
pm2 logs ksrm-api --lines 20 --nostream
curl -s -o /dev/null -w "%{http_code}\n" https://ksrmce.ac.in/api/exam-results          # 200
curl -s -o /dev/null -w "%{http_code}\n" https://ksrmce.ac.in/api/exam-results/admin    # 401
```

## 4. Frontend

```bash
cd /var/www/ksrm/frontend && npm ci && npm run build
grep -rl "localhost:4000" out/_next | head -1      # must print NOTHING
rsync -a --delete out/ /var/www/ksrm/out/
curl -s -o /dev/null -w "%{http_code}\n" https://ksrmce.ac.in/examinations/results/     # 200
```

The build needs about 2 GB of free memory.

## 5. People

Admin > Admins: give the role **Exam Results** to **two** people of the exam cell. The one who uploads cannot publish.

## 6. Results day

1. Uploader: Exam Results > Download the template. Fill it, **Check the file**, **Save as draft**.
2. Publisher: **Check and publish**. Compare at least 3 students with the signed register, then publish.
3. Open https://ksrmce.ac.in/examinations/results/ on a phone and try one student who agreed to it.
4. Something wrong? **Withdraw** hides the result at once. Upload the corrected file and publish again.

## Way back

```bash
rsync -a --delete /var/www/ksrm/out.before-results/ /var/www/ksrm/out/
cd /var/www/ksrm && git checkout "$(cat ~/ksrm_before_results.commit)"
cd backend && npm ci && npm run build && pm2 restart ksrm-api
```

The new tables can stay; the earlier version does not use them.
