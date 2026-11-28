#!/bin/bash
# .kiro/hooks/pre-commit.sh
# Verifies tests, linting, and production build before committing.

set -e

echo "🔮 [Kiro Hook] Running test suite..."
npm test

echo "🧹 [Kiro Hook] Running linter..."
npm run lint

echo "📦 [Kiro Hook] Verifying production build..."
npm run build

echo "✨ [Kiro Hook] All verification checks passed!"
