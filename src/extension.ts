import * as vscode from "vscode";
import { registerAllCommands } from "./commands";
import { CurlCodeLensProvider } from "./codelens/curl-codelens-provider";
import { JsonTreeProvider } from "./json-tree-provider";

export function activate(context: vscode.ExtensionContext): void {
  // Register all text processing commands (11 commands)
  registerAllCommands(context);

  // Register CurlCodeLensProvider for all file types
  const curlCodeLensProvider = new CurlCodeLensProvider();
  const codeLensDisposable = vscode.languages.registerCodeLensProvider(
    "*",
    curlCodeLensProvider
  );
  context.subscriptions.push(codeLensDisposable);

  // Register the runCurl command
  CurlCodeLensProvider.registerRunCurlCommand(context);

  // Register JSON TreeView
  const jsonTreeProvider = new JsonTreeProvider();
  const treeView = vscode.window.createTreeView("devtoolsJsonViewer", {
    treeDataProvider: jsonTreeProvider,
    showCollapseAll: true,
  });
  context.subscriptions.push(treeView);

  // Auto-detect JSON: when selection changes or active editor changes, try to parse and show
  let autoDetectTimer: ReturnType<typeof setTimeout> | undefined;

  function tryAutoDetectJson(): void {
    const editor = vscode.window.activeTextEditor;
    if (!editor) {
      return;
    }

    let text: string;
    if (!editor.selection.isEmpty) {
      text = editor.document.getText(editor.selection);
    } else if (editor.document.languageId === "json" || editor.document.fileName.endsWith(".json")) {
      text = editor.document.getText();
    } else {
      return;
    }

    const trimmed = text.trim();
    // Quick check: must start with { or [
    if (!trimmed.startsWith("{") && !trimmed.startsWith("[")) {
      return;
    }

    try {
      const data = JSON.parse(trimmed);
      jsonTreeProvider.setData(data);
      // 自动显示 JSON Viewer 面板
      vscode.commands.executeCommand("devtoolsJsonViewer.focus");
    } catch {
      // Not valid JSON, ignore silently
    }
  }

  // Debounced auto-detect on selection change
  context.subscriptions.push(
    vscode.window.onDidChangeTextEditorSelection(() => {
      if (autoDetectTimer) {
        clearTimeout(autoDetectTimer);
      }
      autoDetectTimer = setTimeout(tryAutoDetectJson, 300);
    })
  );

  // Auto-detect when switching editors
  context.subscriptions.push(
    vscode.window.onDidChangeActiveTextEditor(() => {
      if (autoDetectTimer) {
        clearTimeout(autoDetectTimer);
      }
      autoDetectTimer = setTimeout(tryAutoDetectJson, 300);
    })
  );

  // JSON Viewer command: parse selected text and show in tree
  context.subscriptions.push(
    vscode.commands.registerCommand("devtools.jsonViewer", () => {
      const editor = vscode.window.activeTextEditor;
      if (!editor) {
        return;
      }

      let text: string;
      if (editor.selection.isEmpty) {
        // No selection: use entire document
        text = editor.document.getText();
      } else {
        text = editor.document.getText(editor.selection);
      }

      try {
        const data = JSON.parse(text);
        jsonTreeProvider.setData(data);
        // Focus the tree view panel
        vscode.commands.executeCommand("devtoolsJsonViewer.focus");
      } catch {
        vscode.window.showErrorMessage("DevKit: 无效的 JSON 字符串");
      }
    })
  );

  // Copy value command
  context.subscriptions.push(
    vscode.commands.registerCommand("devtools.jsonViewerCopyValue", (value: unknown) => {
      const text = typeof value === "string" ? value : JSON.stringify(value);
      vscode.env.clipboard.writeText(text);
      vscode.window.showInformationMessage("DevKit: 已复制到剪贴板");
    })
  );

  // Clear command
  context.subscriptions.push(
    vscode.commands.registerCommand("devtools.jsonViewerClear", () => {
      jsonTreeProvider.clear();
    })
  );
}

export function deactivate(): void {
  // No cleanup needed
}
