# Deploying Open MCP Client

Deploy the frontend to GitHub Pages and the backend to Railway (both free).

**Live URL**: https://projecthamburg.github.io/open-mcp-client

## Architecture

```
┌─────────────────────────┐     ┌─────────────────────────┐
│   GitHub Pages          │     │   Railway               │
│   (Static Frontend)     │────▶│   (Python Backend)      │
│   Next.js Export        │     │   LangGraph Agent       │
└─────────────────────────┘     └─────────────────────────┘
                                          │
                                          ▼
                                ┌─────────────────────────┐
                                │   OpenRouter API        │
                                │   (Free LLM Model)      │
                                └─────────────────────────┘
```

## Step 1: Deploy Backend to Railway

The backend must be deployed first so you have the URL for the frontend.

### 1.1 Create Railway Account
1. Go to [Railway](https://railway.app/)
2. Sign up with GitHub

### 1.2 Deploy the Agent
1. Click "New Project" → "Deploy from GitHub repo"
2. Select `projecthamburg/open-mcp-client`
3. Railway will detect the `agent/` directory
4. Set the root directory to `agent`
5. Add environment variables:
   - `OPENAI_API_KEY` = your OpenRouter key (starts with `sk-or-`)
   - `OPENROUTER_MODEL` = `alibaba/tongyi-deepresearch-30b-a3b:free`
   - `LANGSMITH_API_KEY` = your LangSmith key (optional)

### 1.3 Get Your Railway URL
After deployment, Railway gives you a URL like:
```
https://open-mcp-client-agent-production.up.railway.app
```

Copy this URL - you'll need it for Step 2.

## Step 2: Configure GitHub Pages

### 2.1 Enable GitHub Pages
1. Go to your repo: https://github.com/projecthamburg/open-mcp-client
2. Settings → Pages
3. Source: **GitHub Actions**

### 2.2 Add GitHub Secrets
Go to Settings → Secrets and variables → Actions → New repository secret

| Secret Name | Value | Description |
|-------------|-------|-------------|
| `OPENROUTER_API_KEY` | `sk-or-v1-...` | Your OpenRouter API key |
| `COPILOT_RUNTIME_URL` | `https://your-railway-url.up.railway.app/api/copilotkit` | Your Railway backend URL + `/api/copilotkit` |
| `LANGSMITH_API_KEY` | `lsv2_pt_...` | (Optional) For debugging |

### 2.3 Trigger Deployment
Push to the main branch or manually trigger:
1. Go to Actions tab
2. Select "Deploy to GitHub Pages"
3. Click "Run workflow"

## Step 3: Verify Deployment

1. Wait for the GitHub Actions workflow to complete
2. Visit https://projecthamburg.github.io/open-mcp-client
3. Test by adding the Math server and asking "What is 5 + 3?"

## Troubleshooting

### "Failed to fetch" or CORS errors
- Ensure Railway URL ends with `/api/copilotkit`
- Check Railway logs for errors
- Verify environment variables are set correctly

### "Invalid API key"
- Make sure `OPENROUTER_API_KEY` starts with `sk-or-`
- Regenerate the key if it was exposed publicly

### Blank page on GitHub Pages
- Check the Actions tab for build errors
- Verify `DEPLOY_TARGET=github-pages` is set
- Check browser console for errors

### Agent not responding
- Check Railway deployment logs
- Verify `OPENAI_API_KEY` is set in Railway
- Test the Railway URL directly

## Local Development

```bash
# Clone the repo
git clone https://github.com/projecthamburg/open-mcp-client
cd open-mcp-client

# Copy environment template
cp .env.example .env

# Edit .env with your keys
# OPENAI_API_KEY=sk-or-v1-your-key
# LANGSMITH_API_KEY=lsv2_pt_your-key (optional)

# Install frontend dependencies
npm install

# Install backend dependencies
cd agent && poetry install && cd ..

# Run both services
npm run dev
```

Open http://localhost:3000

## Free Model Options

Default: `alibaba/tongyi-deepresearch-30b-a3b:free`

Other free models on OpenRouter:
- `meta-llama/llama-3.2-3b-instruct:free`
- `google/gemma-2-9b-it:free`
- `mistralai/mistral-7b-instruct:free`

Change by setting `OPENROUTER_MODEL` environment variable.

## Cost Breakdown

| Service | Cost | Limits |
|---------|------|--------|
| GitHub Pages | Free | 100GB bandwidth/month |
| Railway | Free | 500 hours/month, 512MB RAM |
| OpenRouter (free models) | Free | Rate limited |

For production, consider:
- Upgrading Railway plan for more resources
- Using paid OpenRouter models for better performance
- Setting up monitoring and alerts

## Alternative: Deploy Everything to Vercel

If you prefer a simpler setup, deploy to Vercel instead (supports both frontend and serverless functions):

```bash
npm i -g vercel
vercel --prod
```

Set environment variables in Vercel dashboard:
- `OPENAI_API_KEY`
- `OPENROUTER_MODEL`
- `LANGSMITH_API_KEY`
- `AGENT_DEPLOYMENT_URL` (if using separate agent)
