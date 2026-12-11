#!/usr/bin/env bash
set -euo pipefail

image=${1:?Pass the image tag}
port=${2:?Pass the app port}
name=hasansabah-next
backup="$name-previous"

container_ready() {
  docker exec "$name" node -e '
    fetch("http://127.0.0.1:" + process.env.PORT, { signal: AbortSignal.timeout(2000) })
      .then(response => { process.exitCode = response.ok ? 0 : 1 })
      .catch(() => { process.exitCode = 1 })
  '
}

if docker container inspect "$backup" >/dev/null 2>&1; then
  # A previous SSH session may have ended while switching containers.
  if container_ready 2>/dev/null; then
    docker rm "$backup" >/dev/null
  else
    if docker container inspect "$name" >/dev/null 2>&1; then
      docker rm -f "$name" >/dev/null
    fi
    docker rename "$backup" "$name"
    docker start "$name" >/dev/null
  fi
fi

run_args=(--detach --name "$name" --restart unless-stopped)
runtime_env="$HOME/.config/hasansabah-next/runtime.env"
if [[ -f "$runtime_env" ]]; then
  run_args+=(--env-file "$runtime_env")
fi
run_args+=(--env "PORT=$port" --env HOSTNAME=0.0.0.0 --publish "127.0.0.1:$port:$port")

restore_previous() {
  local status=$?
  if (( status == 0 )); then
    return
  fi
  docker logs --tail 60 "$name" >&2 || true
  docker rm -f "$name" >/dev/null 2>&1 || true
  if docker container inspect "$backup" >/dev/null 2>&1; then
    docker rename "$backup" "$name" && docker start "$name"
  fi
}

if docker container inspect "$name" >/dev/null 2>&1; then
  docker rename "$name" "$backup"
  trap restore_previous EXIT
  docker stop "$backup" >/dev/null
else
  trap restore_previous EXIT
fi

docker run "${run_args[@]}" "$image" >/dev/null
for attempt in {1..30}; do
  if container_ready; then
    trap - EXIT
    if docker container inspect "$backup" >/dev/null 2>&1; then
      docker rm "$backup" >/dev/null
    fi
    echo "$image is healthy on port $port."
    exit 0
  fi
  sleep 1
done

echo "New container failed its readiness check." >&2
exit 1
