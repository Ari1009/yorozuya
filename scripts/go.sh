#!/bin/sh
# Builds every program in demos/go into one file the browser can run. Needs Go. Run: sh scripts/go.sh
set -e
root=$(cd "$(dirname "$0")/.." && pwd)
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
cp "$root/demos/go/go.mod" "$work"
imports= cases=
for dir in "$root"/demos/go/*/; do
  name=$(basename "$dir")
  mkdir "$work/$name"
  sed "s/^package main$/package $name/; s/^func main()/func Main()/" "$dir/main.go" > "$work/$name/main.go"
  imports="$imports \"demos/$name\";"
  cases="$cases case \"$name\": $name.Main();"
done
echo "package main; import (\"os\"; $imports); func main() { switch os.Args[1] { $cases } }" > "$work/main.go"
cd "$work"
GOOS=js GOARCH=wasm go build -trimpath -ldflags="-s -w" -o "$root/public/run/demos.wasm" .
cp "$(go env GOROOT)/lib/wasm/wasm_exec.js" "$root/public/run/wasm_exec.js"
