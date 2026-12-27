#!/bin/sh
# Run before each commit that changes a .css or .js file.
# Browsers keep those files for four hours, so each link carries a short hash of the file: change the file and its address changes too.
cd "$(dirname "$0")" || exit 1
for f in *.css *.js; do
  h=$(shasum "$f" | cut -c1-8)
  perl -pi -e 's/((?:href|src)=")\Q'"$f"'\E(?:\?v=[0-9a-f]+)?"/$1'"$f"'?v='"$h"'"/g' *.html
done
