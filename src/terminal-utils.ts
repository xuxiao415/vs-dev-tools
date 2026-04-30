import * as vscode from 'vscode';

/**
 * 在 VS Code 终端中执行命令
 * 如果无活动终端则创建新终端
 * 执行后将焦点切换到终端
 */
export function executeInTerminal(command: string): void {
  let terminal = vscode.window.activeTerminal;
  if (!terminal) {
    terminal = vscode.window.createTerminal('DevTools');
  }
  terminal.show();
  terminal.sendText(command);
}
