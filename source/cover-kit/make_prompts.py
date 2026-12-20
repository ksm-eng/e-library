"""Make ChatGPT/Gemini prompt lists: cover-prompts.csv and page-prompts-L1..L7.csv."""
import csv, json, re, sys
from pathlib import Path
DATA = Path(__file__).resolve().parent.parent / 'artifact-live' / 'data' / 'books'
OUT = Path(sys.argv[1] if len(sys.argv) > 1 else str(Path(__file__).resolve().parent.parent.parent / 'cover-kit'))
TH = {
 'School & Friends': ('학교와 친구', '밝은 과슈 그림', 'bright gouache painting with cheerful colors and lively, expressive kids'),
 'Everyday Life': ('일상생활', '포근한 색연필 그림', 'cozy colored-pencil drawing with soft textures and gentle everyday details'),
 'Seasons & Weather': ('계절과 날씨', '맑은 수채화', 'airy watercolor painting with soft washes that capture the season, light and weather'),
 'Cooking & Food': ('요리와 음식', '따뜻한 유화풍 그림', 'warm, rich oil-pastel style illustration that makes the food look delicious'),
 'Fun Adventures': ('신나는 모험', '역동적인 디지털 페인팅', 'dynamic digital painting with bold colors, dramatic angles and a sense of adventure'),
 'Health & Body': ('건강과 몸', '깔끔한 플랫 일러스트', 'clean, friendly flat vector illustration with simple shapes and clear colors'),
 'Animals': ('동물', '자연 관찰 수채화', 'detailed nature-journal watercolor with realistic fur, feathers and natural habitats'),
 'Classic Tales': ('명작과 우화', '옛 동화책 펜화', 'vintage fairy-tale storybook style with fine ink lines and muted watercolor'),
 'Biography': ('인물 이야기', '회화풍 인물 그림', 'painterly realistic illustration with warm historical tones'),
 'World & Culture': ('세계와 문화', '종이 콜라주', 'layered paper-cut collage with rich patterns and textures from the culture shown'),
 'Family and Me': ('가족과 나', '부드러운 크레용 그림', 'soft pastel crayon drawing with warm, tender colors'),
 'Machines & Tools': ('기계와 도구', '3D 장난감 그림', 'bright 3D clay-toy style render with rounded shapes and soft studio lighting'),
}
PHOTO = ('실사 사진풍', 'photorealistic image that looks like a high-quality nature or documentary photograph')
NOTEXT = "Do not include any text, letters, words, numbers, logos or signatures anywhere in the image."
TITLEONLY = "Apart from the title, do not include any other text, letters, numbers, logos or signatures."
MOTION = ("Animate this picture with only small, gentle movements that fit the scene, for example blinking, breathing, "
          "a tail or leaves swaying, water rippling or clouds drifting. Keep the camera completely still and keep every "
          "character, color and object exactly the same as the picture. 5 to 8 seconds, looping smoothly. No text. No sound.")
def clean(x): return re.sub(r'\s+', ' ', str(x or '')).strip().rstrip('.')
def cut(x, n):
    x = re.sub(r'\s+', ' ', x).strip()
    return x if len(x) <= n else x[:n].rsplit(' ', 1)[0] + '…'
def style(b, L):
    tk, sn, st = TH.get(b.get('topic'), ('기타', '수채화 그림책', 'soft watercolor picture-book illustration'))
    if b['genre'] != 'fiction' and b.get('topic') != 'Biography' and L >= 3: sn, st = PHOTO
    return tk, sn, st
cov = [['파일 이름', '레벨', '번호', '책 제목', '주제(Theme)', '종류', '그림체', 'ChatGPT 요청문']]
for L in range(1, 8):
    pages = [['파일 이름', '레벨', '책 번호', '책 제목', '쪽', '주제(Theme)', '그림체', '쪽 글', '그림 요청문', '움직임 요청문 (그림을 올린 뒤)']]
    for i, b in enumerate(json.load(open(DATA / f'level-{L}.json'))):
        a = b.get('answer') or [''] * 9
        tk, sn, st = style(b, L)
        fic = b['genre'] == 'fiction'
        simple = " Keep it simple and clear for children aged 6 to 8." if L <= 2 else ""
        bio = " Show the person respectfully as an illustration, not a photo." if b.get('topic') == 'Biography' else ""
        if fic:
            scene = (f"Story: \"{b['title']}\". Main characters: {clean(a[0])}. Setting: {clean(a[1])}. "
                     f"Show this moment from the beginning of the story: {clean(a[2])}. Match these details from the first page: \"{cut(b['pages'][0], 220)}\" Do not show the ending.")
        else:
            scene = f"Nonfiction book: \"{b['title']}\". Topic: {clean(a[0])}. Show an inviting scene that explains: {clean(a[1])}.{bio}"
        cov.append([b['id'] + '.png', L, i + 1, b['title'], f"{tk} ({b.get('topic')})", '이야기책' if fic else '정보책', sn,
                    f"{scene} Book cover image in this style: {st}. Square 1:1 image. Write the book title \"{b['title']}\" in big, bold, colorful, easy-to-read letters across the top of the picture, spelled exactly like that. Keep the main characters and the scene below the title, and keep everything well inside the edges. {TITLEONLY}{simple}"])
        for n, txt in enumerate(b['pages'], 1):
            who = f" Characters in this book: {clean(a[0])}. Setting: {clean(a[1])}." if fic else f" Topic: {clean(a[0])}.{bio}"
            p = (f"Picture-book page illustration for \"{b['title']}\", page {n}.{who} "
                 f"Illustrate exactly what this page says: \"{cut(txt, 380)}\" "
                 f"Style: {st}. Keep the same character designs and colors as the cover and the other pages of this book. "
                 f"Wide 16:9 landscape image. {NOTEXT}{simple}")
            pages.append([f"{b['id']}-p{n:02d}.png", L, i + 1, b['title'], n, f"{tk} ({b.get('topic')})", sn, cut(txt, 600), p, MOTION])
    with open(OUT / f'page-prompts-L{L}.csv', 'w', newline='', encoding='utf-8-sig') as f: csv.writer(f).writerows(pages)
    print(L, len(pages) - 1)
with open(OUT / 'cover-prompts.csv', 'w', newline='', encoding='utf-8-sig') as f: csv.writer(f).writerows(cov)
