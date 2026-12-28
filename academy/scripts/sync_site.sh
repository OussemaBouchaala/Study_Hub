#!/bin/sh
# Copy the committed academy (without the author tools) to the public site repository, commit and push.  sh sync_site.sh "message"
set -e; S=/c/Users/LeMonde/Desktop/Study_Hub; D=/c/Users/LeMonde/Desktop/Study_Hub_Academy
cd $S; git -c core.autocrlf=false archive HEAD academy ':!academy/scripts' ':!academy/AUTHORING.md' | tar -x -C $D --strip-components=1
cd $D; git add -A; git commit -q -m "$1"; git push origin main 2>&1 | tail -1; git log -1 --format='%h %an'
