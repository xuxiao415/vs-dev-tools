import * as vscode from "vscode";

/**
 * JSON 树节点
 */
export class JsonTreeItem extends vscode.TreeItem {
  constructor(
    public readonly label: string,
    public readonly collapsibleState: vscode.TreeItemCollapsibleState,
    public readonly value?: unknown,
    public readonly jsonKey?: string
  ) {
    super(label, collapsibleState);
  }
}

/**
 * JSON TreeView 数据提供者
 * 将 JSON 数据解析为可折叠的树形结构
 */
export class JsonTreeProvider implements vscode.TreeDataProvider<JsonTreeItem> {
  private _onDidChangeTreeData = new vscode.EventEmitter<JsonTreeItem | undefined>();
  readonly onDidChangeTreeData = this._onDidChangeTreeData.event;

  private jsonData: unknown = undefined;

  /**
   * 设置要展示的 JSON 数据并刷新树
   */
  setData(data: unknown): void {
    this.jsonData = data;
    this._onDidChangeTreeData.fire(undefined);
  }

  /**
   * 清空树
   */
  clear(): void {
    this.jsonData = undefined;
    this._onDidChangeTreeData.fire(undefined);
  }

  getTreeItem(element: JsonTreeItem): vscode.TreeItem {
    return element;
  }

  getChildren(element?: JsonTreeItem): JsonTreeItem[] {
    if (!element) {
      // 根节点
      if (this.jsonData === undefined) {
        return [];
      }
      return this.buildNodes(this.jsonData, undefined);
    }

    // 子节点
    const value = element.value;
    if (Array.isArray(value)) {
      return value.map((item, index) => this.createNode(`[${index}]`, item));
    }
    if (value !== null && typeof value === "object") {
      return Object.entries(value as Record<string, unknown>).map(([key, val]) =>
        this.createNode(key, val)
      );
    }
    return [];
  }

  /**
   * 构建根级节点
   */
  private buildNodes(data: unknown, _key: string | undefined): JsonTreeItem[] {
    if (Array.isArray(data)) {
      // 根是数组，直接展开元素
      return data.map((item, index) => this.createNode(`[${index}]`, item));
    }
    if (data !== null && typeof data === "object") {
      // 根是对象，直接展开属性
      return Object.entries(data as Record<string, unknown>).map(([key, val]) =>
        this.createNode(key, val)
      );
    }
    // 根是原始值
    return [
      new JsonTreeItem(
        this.formatPrimitive(data),
        vscode.TreeItemCollapsibleState.None
      ),
    ];
  }

  /**
   * 创建一个树节点
   */
  private createNode(key: string, value: unknown): JsonTreeItem {
    if (Array.isArray(value)) {
      const label = `${key}: Array[${value.length}]`;
      const item = new JsonTreeItem(
        label,
        value.length > 0
          ? vscode.TreeItemCollapsibleState.Collapsed
          : vscode.TreeItemCollapsibleState.None,
        value,
        key
      );
      item.description = "";
      item.iconPath = new vscode.ThemeIcon("symbol-array");
      return item;
    }

    if (value !== null && typeof value === "object") {
      const keys = Object.keys(value as Record<string, unknown>);
      const label = `${key}: Object{${keys.length}}`;
      const item = new JsonTreeItem(
        label,
        keys.length > 0
          ? vscode.TreeItemCollapsibleState.Collapsed
          : vscode.TreeItemCollapsibleState.None,
        value,
        key
      );
      item.description = "";
      item.iconPath = new vscode.ThemeIcon("symbol-object");
      return item;
    }

    // 原始值
    const displayValue = this.formatPrimitive(value);
    const item = new JsonTreeItem(
      `${key}: ${displayValue}`,
      vscode.TreeItemCollapsibleState.None,
      value,
      key
    );
    item.iconPath = this.getPrimitiveIcon(value);
    // 点击可复制值
    item.command = {
      command: "devtools.jsonViewerCopyValue",
      title: "Copy Value",
      arguments: [value],
    };
    return item;
  }

  /**
   * 格式化原始值的显示
   */
  private formatPrimitive(value: unknown): string {
    if (value === null) {
      return "null";
    }
    if (typeof value === "string") {
      return `"${value}"`;
    }
    return String(value);
  }

  /**
   * 根据值类型返回图标
   */
  private getPrimitiveIcon(value: unknown): vscode.ThemeIcon {
    if (typeof value === "string") {
      return new vscode.ThemeIcon("symbol-string");
    }
    if (typeof value === "number") {
      return new vscode.ThemeIcon("symbol-number");
    }
    if (typeof value === "boolean") {
      return new vscode.ThemeIcon("symbol-boolean");
    }
    return new vscode.ThemeIcon("symbol-null");
  }
}
