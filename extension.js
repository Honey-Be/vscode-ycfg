// ycfg VS Code 확장 — ycfg-lsp(LSP 서버)를 띄워 Python 파일에 cfg 진단/quickfix를
// 인라인 표시한다. 순수 JS(빌드 단계 없음); LSP 클라이언트만 의존.

const { workspace, window } = require("vscode");
const { LanguageClient, TransportKind } = require("vscode-languageclient/node");

/** @type {import('vscode-languageclient/node').LanguageClient | undefined} */
let client;

function buildServerOptions() {
  const cfg = workspace.getConfiguration("ycfg");
  const command = cfg.get("serverCommand", "ycfg-lsp");
  const args = cfg.get("serverArgs", []);
  const run = { command, args, transport: TransportKind.stdio };
  return { run, debug: run };
}

function buildClientOptions() {
  const cfg = workspace.getConfiguration("ycfg");
  return {
    documentSelector: [{ scheme: "file", language: "python" }],
    initializationOptions: { setup: cfg.get("setup", []) },
  };
}

function activate(context) {
  client = new LanguageClient(
    "ycfg",
    "ycfg",
    buildServerOptions(),
    buildClientOptions(),
  );

  // 서버 실행 실패(예: ycfg-lsp 미설치) 시 안내.
  client.start().catch((err) => {
    window.showErrorMessage(
      `ycfg: LSP 서버를 시작하지 못했습니다. 'pip install ycfg' 후 ycfg-lsp가 ` +
        `PATH에 있는지 확인하세요 (ycfg.serverCommand로 경로 지정 가능). ${err}`,
    );
  });

  // 설정이 바뀌면 클라이언트를 재시작(서버 명령/setup 변경 반영).
  context.subscriptions.push(
    workspace.onDidChangeConfiguration((e) => {
      if (e.affectsConfiguration("ycfg")) {
        deactivate().then(() => activate(context));
      }
    }),
  );
}

function deactivate() {
  if (!client) {
    return undefined;
  }
  const stopping = client.stop();
  client = undefined;
  return stopping;
}

module.exports = { activate, deactivate };
