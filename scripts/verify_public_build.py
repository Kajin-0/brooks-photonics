#!/usr/bin/env python3
"""Verify Pages emits exactly the public static inventory, without QA or archives."""
import argparse
import hashlib
from pathlib import Path
import subprocess

ROOT = Path(__file__).resolve().parents[1]
PUBLIC_DIRECTORIES = {'about', 'assets', 'case-studies', 'class', 'contact', 'posts', 'services', 'thanks', 'utilities'}
PUBLIC_ROOT_FILES = {'CNAME', 'robots.txt', 'sitemap.xml', 'mct_webinar_toy_sim.pptx'}

def public_files():
    tracked = subprocess.check_output(['git', 'ls-files', '-z'], cwd=ROOT).decode().split('\0')
    return {name for name in tracked if name and (ROOT/name).is_file() and (Path(name).parts[0] in PUBLIC_DIRECTORIES or name in PUBLIC_ROOT_FILES or (len(Path(name).parts)==1 and Path(name).suffix in {'.html', '.png', '.ico'}))}

def verify(destination):
    destination = Path(destination).resolve()
    expected = public_files()
    actual = {str(p.relative_to(destination)) for p in destination.rglob('*') if p.is_file()}
    errors = []
    if expected-actual: errors.append('Missing public resources: '+', '.join(sorted(expected-actual)))
    if actual-expected: errors.append('Unexpected deployment files: '+', '.join(sorted(actual-expected)))
    for name in sorted(expected & actual):
        if (ROOT/name).read_bytes() != (destination/name).read_bytes(): errors.append('Public file was rewritten: '+name)
    if errors: raise SystemExit('\n'.join(errors))
    print(f'PASS: {len(expected)} public files preserved byte for byte; docs/scripts/QA/archives/dependencies excluded; assets/docs and all applications retained')
    return sorted(expected)

if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__);parser.add_argument('destination');args=parser.parse_args();verify(args.destination)
