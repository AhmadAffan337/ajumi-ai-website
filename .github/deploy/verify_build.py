#!/usr/bin/env python3
"""Check that a page fetched from the live site was produced by the new build.

usage: verify_build.py <page.html> <new-build static dir>

Next.js names every JS/CSS/font file after its content hash, so a page that
still points at files missing from the new build is being served by the old
process (the restart has not happened yet).

exit 0: every hashed asset the page references exists in the new build
exit 1: the page references an asset that is NOT in the new build
exit 2: the page references no hashed assets at all, so this check cannot tell
"""
import os
import re
import sys
from urllib.parse import unquote

page, static_dir = sys.argv[1], sys.argv[2]
html = open(page, encoding="utf-8", errors="replace").read()

assets = set(re.findall(r"/_next/static/((?:chunks|css|media)/[^\"'\\\s)?#]+)", html))
if not assets:
    print("No hashed /_next/static assets found in the page.")
    sys.exit(2)

missing = sorted(a for a in assets if not os.path.exists(os.path.join(static_dir, unquote(a))))
if missing:
    print(f"{len(missing)} of {len(assets)} assets are not in the new build, e.g. {missing[0]}")
    sys.exit(1)

print(f"All {len(assets)} assets referenced by the page are in the new build.")
sys.exit(0)
