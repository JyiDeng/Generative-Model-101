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
        self.sources = {}

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == 'body' and 'data-model' in attrs:
            self.lesson = True
        if tag == 'figure':
            self.in_main = 'main-figure' in attrs.get('class', '').split()
        if self.in_main and tag == 'img':
            self.images.append([attrs['src'], attrs['alt'].removesuffix('，打开大图')])

        if self.in_main and tag == 'a' and 'figure-source' in attrs.get('class', '').split():
            self.sources[self.images[-1][0]] = attrs['href']

    def handle_endtag(self, tag):
        if tag == 'figure':
            self.in_main = False


if __name__ == '__main__':
    selection = json.loads((ROOT / 'gallery-models.json').read_text(encoding='utf-8'))
    lines = ['// 由 generate-figures.py 从课程页面生成。', 'const mainFigures = {']
    for page in sorted(ROOT.glob('*.html')):
        parser = MainFigures()
        parser.feed(page.read_text(encoding='utf-8'))
        if parser.lesson and not parser.images:
            raise ValueError(f"{page.name} 缺少课程主图")
        for src, caption in parser.images:
            if not caption or not (ROOT / src).is_file():
                raise ValueError(f"{page.name} 的主图缺少图片或说明 {src}")
        chosen = selection.pop(page.stem, {})
        if chosen:
            images = []
            for src, caption in parser.images:
                name = chosen.pop(Path(src).name, None)
                if not name:
                    continue
                if src.lower().endswith('.svg') or '教学示意' in caption:
                    raise ValueError(f'图集不能收录课程自绘图 {src}')
                images.append([src, caption, name, parser.sources.get(src)])
            if chosen:
                raise ValueError(f'{page.name} 找不到已选主图 {chosen}')
            lines.append(f"  '{page.stem}': [")
            for image in images:
                lines.append(f'    {json.dumps(image, ensure_ascii=False)},')
            lines.append('  ],')
    if selection:
        raise ValueError(f'未找到课程 {list(selection)}')
    lines.append('};')
    (ROOT / 'main-figures.js').write_text('\n'.join(lines) + '\n', encoding='utf-8')
