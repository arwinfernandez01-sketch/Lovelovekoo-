param(
  [string]$RemoteUrl
)

if (-not $RemoteUrl) {
  Write-Host "Usage: .\publish.ps1 https://github.com/<USER>/<repo>.git"
  exit 1
}

Write-Host "Initializing git repo (if not already)..."
if (-not (Test-Path .git)) {
  git init
}

git add .

try {
  git commit -m "Initial site commit" -q
} catch {
  Write-Host "No changes to commit or commit failed (maybe already committed). Continuing..."
}

# ensure main branch
git branch -M main 2>$null

# add remote if missing
$existing = git remote get-url origin 2>$null
if (-not $existing) {
  git remote add origin $RemoteUrl
} else {
  git remote set-url origin $RemoteUrl
}

Write-Host "Pushing to origin/main..."
git push -u origin main

Write-Host "Done. Now enable GitHub Pages in the repo Settings -> Pages (branch: main, folder: /)."
