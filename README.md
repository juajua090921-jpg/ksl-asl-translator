# 한국수어–ASL 두 단어 번역기

`outputs/`는 서버 코드 없이 배포할 수 있는 정적 사이트입니다. `videos/` 폴더에 원본 `ksl_hello.mp4`, `ksl_thanks.mp4`, `asl_hello.mp4`, `asl_thanks.mp4`를 넣고, 공식 영상 템플릿을 생성해 `default_templates.json`으로 저장한 뒤 배포본 루트에 포함하세요. 영상은 자르거나 속도 변경·편집하지 말고 원본 그대로 사용하며, 출처표시·비영리·변경금지 조건을 지키세요.

로컬에서는 프로젝트 루트에서 `python -m http.server 8000`을 실행한 다음 `http://localhost:8000/outputs/`로 접속합니다. 카메라는 HTTPS 또는 localhost에서만 허용됩니다. GitHub Pages, Netlify, Vercel, Cloudflare Pages에 `outputs/`의 파일과 `videos/` 및 `default_templates.json`을 정적 사이트로 올린 뒤 배포 링크에서 카메라 권한을 허용하세요. 하위 경로 배포를 고려해 모든 URL은 상대경로입니다.

모든 랜드마크와 영상 처리는 브라우저 안에서 수행되며 서버로 전송되지 않습니다. 공식 영상과 사용자의 체격·환경 차이로 인식률이 낮을 수 있고, `내 동작 추가`로 보완할 수 있습니다. 인식 대상은 네 동작뿐입니다. 영상 출처는 국립국어원 한국수어사전과 ASL-LEX.org이며 비영리 학습·연구 목적의 출처표시를 유지하세요.
