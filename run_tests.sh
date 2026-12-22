#!/usr/bin/env bash
# Megalodon · todas las pruebas: compilación al día, motor y e2e con axe.
set -euo pipefail
cd "$(dirname "$0")"
node scripts/build.mjs --check
node --test tests/engine.test.mjs tests/i18n.test.mjs tests/entreno.test.mjs tests/cita.test.mjs
# Las e2e son independientes entre sí: se reparten en procesos paralelos (E2E_JOBS, 3 por defecto)
n=${E2E_JOBS:-3}; pids=()
for k in $(seq 1 "$n"); do E2E_SHARD="$k/$n" node tests/e2e.mjs & pids+=($!); done
bad=0; for p in "${pids[@]}"; do wait "$p" || bad=1; done
exit "$bad"
