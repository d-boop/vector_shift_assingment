export const NODE_REGISTRY = {
  customInput: {
    toolbarLabel: 'Input',
    title: 'Input',
    width: 200,
    height: 80,
    fields: [
      {
        key: 'inputName',
        kind: 'text',
        label: 'Name',
        defaultFromId: { from: 'customInput-', to: 'input_' },
      },
      {
        key: 'inputType',
        kind: 'select',
        label: 'Type',
        default: 'Text',
        options: [
          { value: 'Text', label: 'Text' },
          { value: 'File', label: 'File' },
        ],
      },
    ],
    handles: [
      { id: 'value', handleType: 'source', position: 'right' },
    ],
  },
  llm: {
    toolbarLabel: 'LLM',
    title: 'LLM',
    description: 'This is a LLM.',
    width: 200,
    height: 80,
    fields: [],
    handles: [
      { id: 'system', handleType: 'target', position: 'left', style: { top: `${100 / 3}%` } },
      { id: 'prompt', handleType: 'target', position: 'left', style: { top: `${200 / 3}%` } },
      { id: 'response', handleType: 'source', position: 'right' },
    ],
  },
  customOutput: {
    toolbarLabel: 'Output',
    title: 'Output',
    width: 200,
    height: 80,
    fields: [
      {
        key: 'outputName',
        kind: 'text',
        label: 'Name',
        defaultFromId: { from: 'customOutput-', to: 'output_' },
      },
      {
        key: 'outputType',
        kind: 'select',
        label: 'Type',
        default: 'Text',
        options: [
          { value: 'Text', label: 'Text' },
          { value: 'File', label: 'Image' },
        ],
      },
    ],
    handles: [
      { id: 'value', handleType: 'target', position: 'left' },
    ],
  },
  text: {
    toolbarLabel: 'Text',
    title: 'Text',
    fields: [
      {
        key: 'text',
        default: '{{input}}',
      },
    ],
    handles: [],
  },
};

const getFieldDefault = (nodeId, field) => {
  if (field.defaultFromId) {
    return nodeId.replace(field.defaultFromId.from, field.defaultFromId.to);
  }
  if (field.default !== undefined) {
    return field.default;
  }
  return '';
};

export const buildNodeData = (nodeId, type) => {
  const config = NODE_REGISTRY[type];
  const data = { id: nodeId, nodeType: type };

  if (!config) {
    return data;
  }

  config.fields.forEach((field) => {
    data[field.key] = getFieldDefault(nodeId, field);
  });

  return data;
};

export const isRegisteredNodeType = (type) => Boolean(NODE_REGISTRY[type]);
