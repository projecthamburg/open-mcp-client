# Deploying Open MCP Client with OpenRouter

This guide explains how to deploy Open MCP Client using OpenRouter's free models via GitHub Actions.

## Quick Setup

### 1. Get an OpenRouter API Key

1. Go to [OpenRouter](https://openrouter.ai/)
2. Sign up/login
3. Go to [Keys](https://openrouter.ai/keys)
4. Create a new API key
5. Copy it (you won't see it again!)

### 2. Configure GitHub Secrets

In your GitHub repository, go to **Settings > Secrets and variables > Actions** and add:

| Secret Name | Description |
|-------------|-------------|
| `OPENROUTER_API_KEY` | Your OpenRouter API key (starts with `sk-or-`) |

### 3. Optional: Deployment Secrets

For automatic deployment, add these additional secrets:

**For Vercel (Frontend):**
- `VERCEL_TOKEN` - Get from [Vercel Settings](https://vercel.com/account/tokens)
- `VERCEL_ORG_ID` - From `.vercel/project.json` after `vercel link`
- `VERCEL_PROJECT_ID` - From `.vercel/project.json` after `vercel link`

**For Railway (Agent Backend):**
- `RAILWAY_TOKEN` - Get from [Railway Settings](https://railway.app/account/tokens)

## Local Development

1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```

2. Edit `.env` and add your OpenRouter API key:
   ```
   OPENAI_API_KEY=sk-or-v1-your-actual-key
   ```

3. Install dependencies:
   ```bash
   # Frontend
   npm install

   # Agent
   cd agent && poetry install
   ```

4. Run the development servers:
   ```bash
   npm run dev
   ```

5. Open http://localhost:3000

## Free Models Available

The default model is `alibaba/tongyi-deepresearch-30b-a3b:free`. Other free options:

| Model | Description |
|-------|-------------|
| `alibaba/tongyi-deepresearch-30b-a3b:free` | Deep research model (default) |
| `meta-llama/llama-3.2-3b-instruct:free` | Fast, lightweight |
| `google/gemma-2-9b-it:free` | Google's Gemma 2 |
| `mistralai/mistral-7b-instruct:free` | Mistral 7B |

To change the model, set the `OPENROUTER_MODEL` environment variable.

## GitHub Actions Workflow

The workflow (`.github/workflows/deploy.yml`) runs on:
- Push to `main` branch
- Pull requests to `main`
- Manual trigger (workflow_dispatch)

### Jobs

1. **build-frontend** - Builds the Next.js app
2. **build-agent** - Installs and verifies the Python agent
3. **deploy-vercel** - (Optional) Deploys frontend to Vercel
4. **deploy-railway** - (Optional) Deploys agent to Railway

### Manual Trigger

You can manually trigger the workflow from the Actions tab in GitHub.

## Architecture for Production

```
┌─────────────────┐     ┌─────────────────┐
│   Vercel        │     │   Railway       │
│   (Frontend)    │────▶│   (Agent)       │
│   Next.js       │     │   LangGraph     │
└─────────────────┘     └─────────────────┘
         │                       │
         │                       │
         ▼                       ▼
┌─────────────────────────────────────────┐
│           OpenRouter API                 │
│   (alibaba/tongyi-deepresearch-30b)     │
└─────────────────────────────────────────┘
```

## Troubleshooting

### "Invalid API Key" Error
- Ensure your OpenRouter key starts with `sk-or-`
- Check that `OPENAI_API_KEY` secret is set correctly in GitHub

### Agent Not Connecting
- Verify `AGENT_DEPLOYMENT_URL` points to your Railway deployment
- Check Railway logs for errors

### Build Failures
- Ensure Node.js 20+ is used
- Ensure Python 3.11 is used
- Check that all dependencies are in `package.json` and `pyproject.toml`

## Cost Considerations

OpenRouter free models have rate limits. For production use, consider:
- Using paid models for better performance
- Setting up usage alerts at https://openrouter.ai/usage
- Implementing caching for repeated queries
