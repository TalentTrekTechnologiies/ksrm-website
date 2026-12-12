# Exam results on ksrmce.ac.in

Branch `feature/exam-results`. Adds three tables, three permissions and the role **Exam Results**. Nothing existing is changed or removed.

## How this server is set up

| What | Where |
|---|---|
| Linux user | `ksrm` (not root) |
| Code | `/home/ksrm/ksrm-website-new` |
| Backend | pm2 app `ksrm-backend`, run by `ksrm` |
| Website files served by nginx | `/var/www/ksrm` (only the built files, not a git copy) |

Run everything below as `ksrm`. From root: `su - ksrm`. This release adds no packages, so `npm ci` is not needed.

## 0. Look first (changes nothing on the live site)

```bash
cd ~/ksrm-website-new && git branch --show-current && git log -1 --oneline && git status --short | grep -v '^??' | head
git fetch origin && git merge-base --is-ancestor HEAD origin/feature/exam-results && echo SAFE-TO-SWITCH
pm2 list
grep -h NEXT_PUBLIC_API_URL frontend/.env.local        # /api
cd backend && npx prisma migrate status | tail -5
```

Go on only if it prints `SAFE-TO-SWITCH` and `git status` shows no changed files. Otherwise the server has work that is not in this branch: stop and sort that out first.

## 1. Back up

```bash
cd ~/ksrm-website-new/backend && umask 077
DB=$(grep '^DATABASE_URL=' .env | cut -d= -f2- | tr -d "\"'" | sed 's/?.*//')
pg_dump -Fc -f ~/before-results.dump "$DB" && pg_restore -l ~/before-results.dump | grep -c 'TABLE DATA'; unset DB
git rev-parse HEAD > ~/before-results.commit
cp -a /var/www/ksrm ~/www-before-results && du -sh ~/www-before-results
umask 022
```

The first number is the count of tables in the backup. If there is an error or it is 0, stop.

## 2. The key for dates of birth (once)

```bash
cd ~/ksrm-website-new/backend
[ -n "$(tail -c1 .env)" ] && echo >> .env
grep -q '^RESULTS_DOB_KEY=' .env || echo "RESULTS_DOB_KEY=$(openssl rand -hex 32)" >> .env
chmod 600 .env && grep -c '^RESULTS_DOB_KEY=' .env      # 1
```

Never change it after a result is uploaded: every student would be refused until the files are uploaded again. Keep a copy with the server's other secrets. Never send it by chat or mail.

## 3. Backend

```bash
cd ~/ksrm-website-new && git checkout feature/exam-results && git pull --ff-only
cd backend && npx prisma migrate deploy && npm run build && pm2 restart ksrm-backend
sleep 8; pm2 logs ksrm-backend --lines 20 --nostream
curl -s -o /dev/null -w "%{http_code}
" https://ksrmce.ac.in/api/exam-results          # 200
curl -s -o /dev/null -w "%{http_code}
" https://ksrmce.ac.in/api/exam-results/admin    # 401
```

## 4. Website

```bash
cd ~/ksrm-website-new/frontend && NEXT_PUBLIC_API_URL=/api npm run build
grep -rl "localhost:4000" out/_next | head -1      # must print NOTHING
ls out/index.html out/examinations/results/index.html
```

Only if the build finished, the `grep` printed nothing and both files are listed:

```bash
rsync -a --delete ~/ksrm-website-new/frontend/out/ /var/www/ksrm/
curl -s -o /dev/null -w "%{http_code}
" https://ksrmce.ac.in/                           # 200
curl -s -o /dev/null -w "%{http_code}
" https://ksrmce.ac.in/examinations/results/     # 200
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
rsync -a --delete ~/www-before-results/ /var/www/ksrm/
cd ~/ksrm-website-new && git checkout "$(cat ~/before-results.commit)"
cd backend && npm run build && pm2 restart ksrm-backend
```

The new tables can stay; the earlier version does not use them. `~/before-results.dump` is only for a damaged database: restoring it loses everything saved after the backup.
