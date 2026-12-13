"""Limited secret screening; not a substitute for managed secret scanning."""
import os
import re
import subprocess
import sys

PATTERNS = {
    "private-key": rb"-----BEGIN (?:RSA |EC |OPENSSH |DSA |ENCRYPTED )?PRIVATE KEY-----",
    "github-token": rb"\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,})\b",
    "supabase-secret": rb"\bsb_secret_[A-Za-z0-9_-]{15,}\b",
    "aws-access-key": rb"\b(?:AKIA|ASIA)[A-Z0-9]{16}\b",
    "jwt": rb"\beyJ[A-Za-z0-9_-]{10,}\.eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\b",
    "database-url": rb"(?:postgres(?:ql)?|mysql)://[^:\s]+:[^@\s]+@",
}
def git(*args):
    return subprocess.check_output(["git", *args])
def matches(data):
    return [name for name, pattern in PATTERNS.items() if re.search(pattern, data)]
def main():
    failures = 0
    seen = set()
    for commit in git("rev-list", "HEAD").decode().splitlines():
        for entry in git("ls-tree", "-rz", commit).split(b"\0"):
            if not entry:
                continue
            meta, path = entry.split(b"\t", 1)
            _, kind, oid = meta.split()
            if kind != b"blob" or oid in seen:
                continue
            seen.add(oid)
            for name in matches(git("cat-file", "blob", oid.decode())):
                print("Potential secret:", name, "in", repr(os.fsdecode(path)))
                failures += 1
    print(f"Screened {len(seen)} unique reachable blobs; {failures} findings.")
    return int(bool(failures))
if __name__ == "__main__":
    sys.exit(main())
