export function validateAndFormatField(
  rawField: string,
  selectedType: string,
  validTypes: Record<string, string>
): string {
  const fieldParts = rawField.trim().split(' ');
  const fieldType = fieldParts[0];

  if (Object.values(validTypes).includes(fieldType)) {
    if (fieldType !== selectedType) {
      return `${selectedType} ${fieldParts.slice(1).join(' ')}`;
    }
    return rawField;
  }
  return `${selectedType} ${rawField}`;
}
