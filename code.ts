figma.showUI(__html__, { width: 520, height: 480 });
/**
 * Recursively converts a Figma node to a Markdown list (supports mind maps in FigJam).
 * @param node - Figma scene node
 * @param depth - Nesting level
 * @param listType - List type: '-', '1.', '- [ ]'
 */
function buildMindmapMarkdown(root: SceneNode, allNodes: readonly SceneNode[], depth = 0, listType: '-' | '1.' | '- [ ]' = '-') {
  let markdown = '';
  const prefix = listType === '1.' ? `${'  '.repeat(depth)}${depth + 1}. ` : `${'  '.repeat(depth)}${listType} `;
  let label = '';
  if (root.type === 'TEXT') label = (root as TextNode).characters;
  else label = root.name;
  markdown += `${prefix}${label}\n`;

  // Find all CONNECTORs where this node is the source
  const children: SceneNode[] = [];
  for (const node of allNodes) {
    if (node.type === 'CONNECTOR' && node.connectorStart && node.connectorEnd) {
      // In FigJam, connectorStart/End may be {endpointNodeId: string}
      const startId = (node.connectorStart as any).endpointNodeId;
      const endId = (node.connectorEnd as any).endpointNodeId;
      if (startId === root.id) {
        const child = allNodes.find(n => n.id === endId);
        if (child && child.id !== root.id) children.push(child);
      }
    }
  }
  for (const child of children) {
    markdown += buildMindmapMarkdown(child, allNodes, depth + 1, listType);
  }
  return markdown;
}

function processNode(node: SceneNode, depth = 0, listType: '-' | '1.' | '- [ ]' = '-'): string {
  let markdownText = '';
  const prefix = listType === '1.' ? `${'  '.repeat(depth)}${depth + 1}. ` : `${'  '.repeat(depth)}${listType} `;

  if (node.type === 'TEXT') {
    markdownText += `${prefix}${(node as TextNode).characters}\n`;
  } else if (node.type === 'STICKY' || node.type === 'SHAPE_WITH_TEXT') {
    markdownText += `${prefix}${node.name}\n`;
    if ('children' in node && Array.isArray((node as any).children) && (node as any).children.length > 0) {
      for (const child of (node as any).children) {
        markdownText += processNode(child, depth + 1, listType);
      }
    }
  } else if ('children' in node) {
    if (node.type === 'SECTION' || node.type === 'GROUP') {
      markdownText += `${prefix}${node.name}\n`;
    }
    for (const child of node.children) {
      markdownText += processNode(child, depth + 1, listType);
    }
  }
  return markdownText;
}

figma.on('selectionchange', () => {
  figma.ui.postMessage({ type: 'auto-generate' });
});

figma.ui.onmessage = msg => {
  if (msg.type === 'generate-markdown' || msg.type === 'auto-generate') {
    const nodes = figma.currentPage.selection;
    let markdownText = '';
    const listType = msg.listType || '-';
    if (!nodes.length) {
      figma.ui.postMessage({ type: 'markdown-generated', markdown: '⚠️ Nothing selected!' });
      return;
    }
    // If a single shape/sticky/text is selected, build a mind map
    if (nodes.length === 1 && ['SHAPE_WITH_TEXT','STICKY','TEXT'].includes(nodes[0].type)) {
      markdownText = buildMindmapMarkdown(nodes[0], figma.currentPage.children, 0, listType);
    } else {
      for (let node of nodes) {
        markdownText += processNode(node, 0, listType);
      }
    }
    figma.ui.postMessage({ type: 'markdown-generated', markdown: markdownText });
  } else if (msg.type === 'resize-ui') {
    let width = 340, height = 320;
    if (msg.size === 'small') { width = 220; height = 180; }
    if (msg.size === 'medium') { width = 340; height = 320; }
    if (msg.size === 'large') { width = 520; height = 480; }
    figma.showUI(__html__, { width, height });
  }
};
