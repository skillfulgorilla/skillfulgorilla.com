APP_NAME := studio
GREEN := $(shell tput -Txterm setaf 2)
YELLOW := $(shell tput -Txterm setaf 3)
RED := $(shell tput -Txterm setaf 1)
RESET := $(shell tput -Txterm sgr0)

.DEFAULT_GOAL := help

# 🧩 Local Development

run: ## Start development server
	npm run dev

build: ## Build for production
	npm run build

start: ## Start production server (run build first)
	npm run start

setup: ## Full project setup
	npm install

install: ## Install dependencies
	npm install

# 🧪 Testing & Type Checking

typecheck: ## Run TypeScript type checking
	npx tsc --noEmit

# 🔍 Linting & Formatting

lint: ## Run ESLint
	npm run lint

lint.fix: ## Run ESLint with auto-fix
	npx next lint --fix

format: ## Format code with Prettier
	npx prettier --write "src/**/*.{ts,tsx,js,jsx,json,css,md,mdx}"

format.check: ## Check code formatting
	npx prettier --check "src/**/*.{ts,tsx,js,jsx,json,css,md,mdx}"

# 🏗️ Build & Deploy

clean: ## Clean build artifacts
	rm -rf .next out node_modules/.cache

clean.all: ## Clean everything including node_modules
	rm -rf .next out node_modules

check: lint typecheck ## Run all checks (lint + typecheck)
	@echo "$(GREEN)✓ All checks passed$(RESET)"

# 🧰 Utilities

deps.update: ## Update all dependencies
	npm update

deps.outdated: ## Show outdated dependencies
	npm outdated

size: ## Show bundle size analysis
	@npx next build 2>&1 | grep -A 100 "Route (app)"

# 📖 Help

help: ## Show all available make targets
	@echo "$(GREEN)$(APP_NAME) - Available targets:$(RESET)"
	@grep -E '^[a-zA-Z0-9_.-]+:.*?## .*$$' $(MAKEFILE_LIST) \
		| sort \
		| awk 'BEGIN {FS = ":.*?## "}; {printf "  $(YELLOW)%-20s$(RESET) %s\n", $$1, $$2}'

.PHONY: run build start setup install typecheck lint lint.fix format format.check clean clean.all check deps.update deps.outdated size help
