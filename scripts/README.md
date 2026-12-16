# MOBA 웹폰트

`src/locales/`의 번역을 고친 뒤 저장소 루트에서 다음 명령을 실행합니다. [uv](https://docs.astral.sh/uv/)가 처음 실행할 때 Python 3.11 이상과 스크립트에 지정된 FontTools, Brotli를 준비합니다.

```sh
scripts/subset-fonts --check
```

검사는 로컬 WOFF2의 문자표를 읽습니다. 한국어와 영어는 본문 글꼴을 공유합니다. 제목은 네 언어를 각각 검사합니다. 번역에 쓰인 글자가 해당 글꼴 하나에라도 없으면 파일명, 언어, 유니코드와 글자를 표시하고 종료 코드 1을 반환합니다. 줄바꿈과 탭은 제외합니다.

## 빠진 글자가 있을 때

```sh
scripts/subset-fonts --build
scripts/subset-fonts --check
npm run build
```

`--build`는 [Google Fonts 원본](https://github.com/google/fonts/tree/99c71a05dd6b9e1224bd42d3ecef52ad91f72f65/ofl)을 내려받고 SHA-256을 확인합니다. [스크립트](subset-fonts)의 `FACES`에 원본 경로, 해시, 적용 언어가 있습니다. 원본을 이미 내려받았다면 `ofl/`을 포함하는 저장소 경로를 지정합니다.

```sh
scripts/subset-fonts --build --sources /path/to/google-fonts
```

| 용도 | 원본 글꼴 | 출력 파일 |
| --- | --- | --- |
| 한국어 제목 | Nanum Myeongjo Bold | `shore-ko.woff2` |
| 영어 제목 | Libre Baskerville Bold | `shore-en.woff2` |
| 일본어와 중국어 제목 | Noto Serif JP, SC | `shore-ja.woff2`, `shore-zh.woff2` |
| 한국어와 영어 본문 | Noto Sans KR | `text-ko.woff2` |
| 일본어와 중국어 본문 | Noto Sans JP, SC | `text-ja.woff2`, `text-zh.woff2` |

일부 원본에 없는 아래첨자 ₂는 Libre Baskerville에서, 다른 언어 문장에 들어가는 한글은 한국어 글꼴에서 가져옵니다. 일곱 파일 모두 검사를 통과한 뒤에만 `public/fonts/`에 반영합니다. 다시 만들어도 글자가 빠지면 그 글자를 지원하는 원본과 사용 허가를 확인하세요. 글꼴을 배포할 때는 같은 디렉터리의 SIL Open Font License 파일을 함께 둡니다.
