.PHONY: help install dev build preview lint typecheck clean lab docker-build docker-run demo check all setup

# ── Marko Lab — AI Tech Stack Learning Lab ──────────────────────────
# React + Vite | LLM | DevOps | MLOps | Feynman metoda

# Osiguraj da make vidi node/npm (Homebrew, nvm, fnm, volta)
export PATH := /opt/homebrew/bin:/usr/local/bin:$(HOME)/.nvm/versions/node/$(shell ls $(HOME)/.nvm/versions/node 2>/dev/null | tail -1)/bin:$(HOME)/.volta/bin:$(PATH)
NPM := $(shell command -v npm 2>/dev/null)

help: ## Prikaži sve dostupne komande
	@echo ""
	@echo "  Marko Lab — Makefile komande"
	@echo "  ────────────────────────────"
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | \
		awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-18s\033[0m %s\n", $$1, $$2}'
	@echo ""

setup: ## Proveri Node.js i instaliraj zavisnosti
	@if [ -z "$(NPM)" ]; then \
		echo "✗ npm nije pronađen."; \
		echo "  Instaliraj Node.js: brew install node"; \
		echo "  Ili preko nvm: curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash"; \
		exit 1; \
	fi
	@echo "✓ Node: $$(node --version) | npm: $$(npm --version)"
	@$(NPM) install

install: setup ## Instaliraj npm zavisnosti

dev: ## Pokreni dev server (http://localhost:5173)
	@if [ -z "$(NPM)" ]; then $(MAKE) setup; fi
	@if [ ! -d node_modules ]; then $(MAKE) install; fi
	$(NPM) run dev

build: ## Production build
	@if [ -z "$(NPM)" ]; then $(MAKE) setup; fi
	$(NPM) run build

preview: build ## Preview production build-a
	$(NPM) run preview

lint: ## ESLint provera
	$(NPM) run lint

typecheck: ## TypeScript provera tipova
	$(NPM) run typecheck

clean: ## Obriši node_modules i dist
	rm -rf node_modules dist

check: lint typecheck ## Lint + typecheck (CI korak)
	@echo "✓ Sve provere prošle"

all: install check build ## Full pipeline: install → check → build

demo: dev ## Alias za dev — pokreni interaktivni lab

# ── Docker (opciono, za DevOps lab) ───────────────────────────────

docker-build: build ## Build Docker image za lab
	docker build -t marko-lab:latest .

docker-run: docker-build ## Pokreni lab u Docker kontejneru
	docker run --rm -p 8080:80 marko-lab:latest

# ── Lab specifične komande ──────────────────────────────────────────

lab-llm: ## Otvori LLM lab sekciju u browseru
	@echo "→ http://localhost:5173/llm"
	@echo "Pokreni 'make dev' u drugom terminalu"

lab-devops: ## Otvori DevOps lab sekciju
	@echo "→ http://localhost:5173/devops"

lab-mlops: ## Otvori MLOps lab sekciju
	@echo "→ http://localhost:5173/mlops"

lab-glossary: ## Otvori Feynman glossary
	@echo "→ http://localhost:5173/glossary"
