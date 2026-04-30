import * as vscode from 'vscode';

/**
 * 获取当前活动编辑器中的选中文本
 * @returns 选中文本和选区范围，如果无选中文本则返回 undefined
 */
export function getSelectedText(): { text: string; selection: vscode.Selection; editor: vscode.TextEditor } | undefined {
  const editor = vscode.window.activeTextEditor;
  if (!editor) return undefined;

  const selection = editor.selection;
  if (selection.isEmpty) return undefined;

  const text = editor.document.getText(selection);
  return { text, selection, editor };
}

/**
 * 替换编辑器中指定选区的文本
 */
export async function replaceSelectedText(
  editor: vscode.TextEditor,
  selection: vscode.Selection,
  newText: string
): Promise<boolean> {
  return editor.edit(editBuilder => {
    editBuilder.replace(selection, newText);
  });
}
