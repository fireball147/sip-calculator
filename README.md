# SIP Calculator - Excel Add-in

A custom Excel function (`=SIP.SIPVALUE()`) that calculates the final corpus for a Systematic Investment Plan (SIP) with optional withdrawal phase modeling.

## Deploy to GitHub Pages (one-time setup)

### Step 1: Create a GitHub repo

Go to [github.com/new](https://github.com/new) and create a new repository (e.g. `sip-calculator`). It can be public or private.

### Step 2: Initialize git and push

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/sip-calculator.git
git push -u origin main
```

### Step 3: Update manifest URLs

Replace `YOUR_USERNAME` with your GitHub username and `sip-calculator` with your repo name:

```bash
npm run set-url -- https://YOUR_USERNAME.github.io/sip-calculator
```

This updates all URLs in `manifest.xml` from `localhost:3000` to your GitHub Pages URL.

### Step 4: Build and deploy

```bash
npm run deploy
```

This builds the project and pushes the `dist/` contents to a `gh-pages` branch automatically.

### Step 5: Enable GitHub Pages

1. Go to your repo on GitHub → **Settings** → **Pages**
2. Under **Source**, select **Deploy from a branch**
3. Select branch: **gh-pages**, folder: **/ (root)**
4. Click **Save**
5. Wait 1-2 minutes for the site to go live at `https://YOUR_USERNAME.github.io/sip-calculator`

### Step 6: Verify

Visit `https://YOUR_USERNAME.github.io/sip-calculator/functions.json` in your browser. If you see the JSON metadata, the hosting is working.

## Share with Others

After deployment, you only need to share **one file**: `manifest.xml`

Send it to your colleagues. They sideload it into Excel:

### Excel on Mac
1. Open Excel → **Insert** → **Add-ins** → **My Add-ins**
2. Click **Upload My Add-in**
3. Browse to `manifest.xml` → **Open**

### Excel on Windows
1. Open Excel → **Insert** → **Get Add-ins** → **My Add-ins**
2. Click **Upload My Add-in**
3. Browse to `manifest.xml` → **Upload**

### Excel Online
1. Open Excel Online → **Insert** → **Office Add-ins**
2. Click **Upload My Add-in**
3. Browse to `manifest.xml` → **Upload**

## Updating the Add-in

When you change the function code:

```bash
npm run deploy
```

That's it. The `gh-pages` branch gets updated, GitHub Pages serves the new version, and everyone using the add-in gets the update automatically (no re-sideloading needed).

## Usage

Once loaded, type in any cell:

```
=SIP.SIPVALUE(monthlySIP, years, annualCAGR)
```

### Parameters

| Parameter | Required | Description | Example |
|-----------|----------|-------------|---------|
| `monthlySIP` | Yes | Monthly investment amount | `28000` |
| `years` | Yes | Accumulation phase duration (years) | `10` |
| `annualCAGR` | Yes | Expected annual return (decimal) | `0.12` |
| `withdrawalYears` | No | Withdrawal phase duration (years) | `15` |
| `monthlyWithdrawal` | No | Starting monthly withdrawal | `28000` |
| `withdrawalCAGR` | No | Phase 2 corpus growth rate (decimal) | `0.10` |
| `withdrawalGrowth` | No | Annual withdrawal increase (decimal) | `0.05` |
| `useNominal` | No | FALSE (default) = effective rate, TRUE = nominal (r/12) | `TRUE` |

### Rate Modes

- **Effective (default):** monthly rate = (1 + annual rate)^(1/12) − 1
- **Nominal:** monthly rate = annual rate / 12

### Examples

**Basic SIP** — 28,000/month for 10 years at 12% CAGR:
```
=SIP.SIPVALUE(28000, 10, 0.12)
```

**With nominal rate:**
```
=SIP.SIPVALUE(28000, 10, 0.12, 0, 0, 0, 0, TRUE)
```

**With withdrawal phase** — accumulate, then withdraw 28,000/month (growing 5%/year) for 15 years at 10% growth:
```
=SIP.SIPVALUE(28000, 10, 0.12, 15, 28000, 0.10, 0.05)
```

## Local Development

```bash
npm install
npm run dev
```

Starts a local HTTPS server at `https://localhost:3000`. Accept the self-signed certificate in your browser, then sideload `manifest.xml` into Excel.
