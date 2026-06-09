# vscode-ycfg

VS Code 확장 — Python 파일에 **cfg-aware 진단**(YCF001/YCF002/YCF999)과
**quickfix**(`if cfg(...)`로 감싸기 / `@cfg(...)` 추가)를 인라인 표시한다.
[ycfg](https://pypi.org/project/ycfg/)가 제공하는 LSP 서버(`ycfg-lsp`)를 띄우는
얇은 LSP 클라이언트다.

## 요구 사항

- Python 환경에 `ycfg`가 설치되어 `ycfg-lsp`가 PATH에 있어야 한다:
  ```sh
  pip install ycfg
  ```
  (또는 `ycfg.serverCommand`에 절대 경로 지정.)

## 설정

| 설정 | 기본값 | 설명 |
|---|---|---|
| `ycfg.serverCommand` | `ycfg-lsp` | LSP 서버 실행 명령 |
| `ycfg.serverArgs` | `[]` | 서버에 전달할 추가 인자 |
| `ycfg.setup` | `[]` | 린트 전 import할 모듈들(feature 그룹 선언 주입; `initializationOptions.setup`) |

예: 상호 배타 feature 그룹을 쓰는 프로젝트라면
```jsonc
// .vscode/settings.json
{ "ycfg.setup": ["myapp.cfg_setup"] }
```

## 빌드 / 설치

```sh
npm install
npm run package          # vsce package → vscode-ycfg-0.1.0.vsix
code --install-extension vscode-ycfg-0.1.0.vsix
```

개발 중에는 이 폴더를 VS Code로 열고 F5(Extension Development Host)로 실행한다.

## 동작

`onLanguage:python`에서 활성화되어 `ycfg-lsp`를 stdio로 구동하고, 파일을 열거나
저장/편집할 때 `textDocument/publishDiagnostics`로 받은 경고를 표시한다. 진단 위의
전구(💡)에서 quickfix를 적용할 수 있다.

라이선스: Unlicense (public domain).
