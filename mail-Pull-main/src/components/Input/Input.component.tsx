import type { inputAttributes } from "../../utilties/typedec";

export function Input(props: inputAttributes) {
  const {
    displayText,
    className,
    placeHolder,
    type,
    displayType,
    onChange,
    payload,
      required = false,
    divClassName,
    maxLength,
    value,
    displayTextClassName, //custom class for display text
  } = props;

  const handleOnChange = (text: string) => {
    if (!onChange) return;
    onChange(text, payload);
  };

  return (
    <div
      className={`w-full h-auto flex ${
        displayType ? displayType : "flex-col"
      } ${divClassName}`}
    >
      <p className={`py-2 ${displayTextClassName || ''}`}>{displayText}</p>
      <input
        placeholder={placeHolder}
        type={type}
        maxLength={props.maxLength}
        value={value as any}
        className={`outline-none px-3 py-2 ${className}`}
        onChange={(text) => handleOnChange(text.target.value)}
        required={required}
      />
    </div>
  );
}
