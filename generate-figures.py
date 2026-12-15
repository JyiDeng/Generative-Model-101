"""课程主图有变动时，运行此脚本更新速览页，便于直接打开本地 HTML。"""

import json
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).parent


class MainFigures(HTMLParser):
    def __init__(self):
        super().__init__()
        self.in_main = False
        self.images = []
        self.lesson = False

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == 'body' and 'data-model' in attrs:
            self.lesson = True
        if tag == 'figure':
            self.in_main = 'main-figure' in attrs.get('class', '').split()
        if self.in_main and tag == 'img':
            self.images.append([attrs['src'], attrs['alt'].removesuffix('，打开大图')])

    def handle_endtag(self, tag):
        if tag == 'figure':
            self.in_main = False


if __name__ == '__main__':
    lines = ['// 由 generate-figures.py 从课程页面生成。', 'const mainFigures = {']
    for page in sorted(ROOT.glob('*.html')):
        parser = MainFigures()
        parser.feed(page.read_text(encoding='utf-8'))
        if parser.lesson and not parser.images:
            raise ValueError(f"{page.name} 缺少课程主图")
        for src, caption in parser.images:
            if not caption or not (ROOT / src).is_file():
                raise ValueError(f"{page.name} 的主图缺少图片或说明 {src}")
        if parser.images:
            lines.append(f"  '{page.stem}': [")
            for image in parser.images:
                lines.append(f'    {json.dumps(image, ensure_ascii=False)},')
            lines.append('  ],')
    lines.append('};')
    (ROOT / 'main-figures.js').write_text('\n'.join(lines) + '\n', encoding='utf-8')
