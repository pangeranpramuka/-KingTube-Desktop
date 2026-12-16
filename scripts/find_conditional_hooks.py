import os, glob, re

# Check for early returns before hooks or hooks inside blocks
def analyze_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        lines = f.readlines()

    in_component = False
    has_early_return = False
    issues = []

    for idx, line in enumerate(lines, 1):
        stripped = line.strip()

        # Detect early return in component
        if re.search(r'if\s*\(.*?\)\s*return\b', stripped) or re.search(r'^\s*return\s+<', stripped):
            has_early_return = True

        # Detect hook call
        hook_match = re.search(r'\b(use[A-Z][a-zA-Z0-9_]*)\s*\(', stripped)
        if hook_match:
            hook_name = hook_match.group(1)
            # Ignore store getState / setState / useState / useCallback / useMemo if not conditional
            if has_early_return and not hook_name.endswith('.getState') and not hook_name.endswith('.setState'):
                issues.append((idx, hook_name, line.strip()))

        # Reset on component end / start
        if stripped.startswith('export const') or stripped.startswith('export function') or stripped.startswith('function '):
            has_early_return = False

    return issues

all_issues = {}
for root, _, files in os.walk('src'):
    for file in files:
        if file.endswith('.tsx') or file.endswith('.ts'):
            path = os.path.join(root, file)
            found = analyze_file(path)
            if found:
                all_issues[path] = found

for path, items in all_issues.items():
    print(f"=== {path} ===")
    for line_num, hook, code in items:
        print(f"  Line {line_num}: {hook} -> {code}")
