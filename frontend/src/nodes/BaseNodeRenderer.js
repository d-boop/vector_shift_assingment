import { BaseNode } from './BaseNode';
import { NodeHandle } from './NodeHandle';
import { NodeSelectField, NodeTextField } from './NodeField';
import { useNodeFields } from './useNodeFields';

const renderField = (field, values, setFieldValue) => {
  const value = values[field.key];
  const onChange = (event) => setFieldValue(field.key, event.target.value);

  if (field.kind === 'select') {
    return (
      <NodeSelectField
        key={field.key}
        label={field.label}
        value={value}
        options={field.options}
        onChange={onChange}
      />
    );
  }

  return (
    <NodeTextField
      key={field.key}
      label={field.label}
      value={value}
      onChange={onChange}
    />
  );
};

export const BaseNodeRenderer = ({ id, data, config }) => {
  const { values, setFieldValue } = useNodeFields(id, data, config.fields);

  const leftHandles = config.handles.filter((handle) => handle.position === 'left');
  const otherHandles = config.handles.filter((handle) => handle.position !== 'left');

  return (
    <BaseNode
      title={config.title}
      description={config.description}
      width={config.width}
      height={config.height}
      handlesBefore={leftHandles.map((handle) => (
        <NodeHandle key={handle.id} nodeId={id} {...handle} />
      ))}
    >
      {config.fields.map((field) => renderField(field, values, setFieldValue))}
      {otherHandles.map((handle) => (
        <NodeHandle key={handle.id} nodeId={id} {...handle} />
      ))}
    </BaseNode>
  );
};
