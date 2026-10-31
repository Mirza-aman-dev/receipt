import json
import os

with open('/Users/mirzaaman/.gemini/antigravity-ide/brain/c7461be7-c5ea-4e4e-85cb-ee8da663a3d2/.system_generated/steps/49/output.txt', 'r') as f:
    data = json.load(f)

design_md = data['designSystems'][0]['designSystem']['designMd']
with open('stitch_assets/7_design_system.md', 'w') as f:
    f.write(design_md)

with open('stitch_assets/7_design_system.json', 'w') as f:
    json.dump(data['designSystems'][0], f, indent=2)
