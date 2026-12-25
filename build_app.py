#!/usr/bin/env python3
"""Build Off-road Navigator PWA into single HTML file"""

import sys
import os

sys.path.insert(0, os.path.join(os.path.dirname(__file__), 'sections'))

from html_header import html_header
from html_ui import html_ui
from js_maps import js_maps

html_footer = """
    <!-- PWA Service Worker Registration -->
    <script>
        if ('serviceWorker' in navigator) {
            window.addEventListener('load', () => {
                navigator.serviceWorker.register('service-worker.js')
                    .then(reg => console.log('SW registered'))
                    .catch(err => console.log('SW registration failed:', err));
            });
        }
    </script>
</body>
</html>
"""

def build():
    output = html_header + html_ui + js_maps + html_footer

    output_file = 'OFF-ROAD-NAVIGATOR.html'
    with open(output_file, 'w', encoding='utf-8') as f:
        f.write(output)

    size = len(output)
    print(f'✓ Built {output_file} ({size:,} bytes)')
    print(f'  Lines: {output.count(chr(10)):,}')

if __name__ == '__main__':
    build()
