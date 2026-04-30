import * as vscode from 'vscode';
import { parseCurlCommands, mergeCurlCommand } from '../utils/curl-parser';
import { executeInTerminal } from '../terminal-utils';

export class CurlCodeLensProvider implements vscode.CodeLensProvider {
  private _onDidChangeCodeLenses: vscode.EventEmitter<void> = new vscode.EventEmitter<void>();
  public readonly onDidChangeCodeLenses: vscode.Event<void> = this._onDidChangeCodeLenses.event;

  constructor() {
    // Listen for document changes to refresh CodeLenses
    vscode.workspace.onDidChangeTextDocument(() => {
      this._onDidChangeCodeLenses.fire();
    });
  }

  provideCodeLenses(document: vscode.TextDocument, _token: vscode.CancellationToken): vscode.CodeLens[] {
    const text = document.getText();
    const curlCommands = parseCurlCommands(text);

    return curlCommands.map(cmdInfo => {
      const range = new vscode.Range(cmdInfo.startLine, 0, cmdInfo.startLine, 0);
      return new vscode.CodeLens(range, {
        title: '▶ Run Curl',
        command: 'devtools.runCurl',
        arguments: [cmdInfo.command]
      });
    });
  }

  /**
   * Register the runCurl command that executes curl commands in terminal
   */
  static registerRunCurlCommand(context: vscode.ExtensionContext): void {
    const disposable = vscode.commands.registerCommand('devtools.runCurl', (command?: string) => {
      // 如果没有从 CodeLens 传入参数，尝试获取选中文本
      if (!command) {
        const editor = vscode.window.activeTextEditor;
        if (!editor || editor.selection.isEmpty) {
          vscode.window.showErrorMessage('DevTools: 请选中 curl 命令或通过 CodeLens 按钮运行');
          return;
        }
        command = editor.document.getText(editor.selection);
      }
      const merged = mergeCurlCommand(command);
      executeInTerminal(merged);
    });
    context.subscriptions.push(disposable);
  }
}
