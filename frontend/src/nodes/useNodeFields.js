import { useState } from 'react';
import { useStore } from '../store';

const resolveDefault = (nodeId, data, field) => {
  if (data?.[field.key] !== undefined) {
    return data[field.key];
  }
  if (field.defaultFromId) {
    return nodeId.replace(field.defaultFromId.from, field.defaultFromId.to);
  }
  if (field.default !== undefined) {
    return field.default;
  }
  return '';
};

export const useNodeFields = (nodeId, data, fields) => {
  const updateNodeField = useStore((state) => state.updateNodeField);

  const [values, setValues] = useState(() =>
    Object.fromEntries(fields.map((field) => [field.key, resolveDefault(nodeId, data, field)]))
  );

  const setFieldValue = (fieldKey, fieldValue) => {
    setValues((prev) => ({ ...prev, [fieldKey]: fieldValue }));
    updateNodeField(nodeId, fieldKey, fieldValue);
  };

  return { values, setFieldValue };
};
