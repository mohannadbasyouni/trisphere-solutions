import re

with open('c:/Projects/trisphere-solutions/trisphere/index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# Extract Logo Strip block
logo_pattern = r'(        <!-- Logo strip: Mintlify section style.*?<!-- /Mintlify-style logo section -->\n)'
logo_match = re.search(logo_pattern, content, re.DOTALL)
logo_strip = logo_match.group(1)

# Remove Logo Strip from its original place
content = content.replace(logo_strip, '')

# Find the insertion point (after the mission body div)
mission_body_pattern = r'(        <!-- Mission body: no box -->\n        <div class="container section-padding fade-in-section mission-body">\n            <h3 class="mission-label">TriSphere\'s Mission</h3>\n            <p class="mission-block">.*?</p>\n        </div>\n)'
mission_match = re.search(mission_body_pattern, content, re.DOTALL)
mission_body = mission_match.group(1)

# Insert Logo Strip right after mission body
new_insertion = mission_body + "\n" + logo_strip
content = content.replace(mission_body, new_insertion)

with open('c:/Projects/trisphere-solutions/trisphere/index.html', 'w', encoding='utf-8') as f:
    f.write(content)
