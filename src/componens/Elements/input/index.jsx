import { forwardRef } from "react";
import Input from "./Input";
import Label from "./Label";

const InputForm = forwardRef((props, ref) => {
  const { label, name, type, placeholder, error, ...rest } = props;
  return (
    <div className="mb-6">
      <Label htmlFor={name}>{label}</Label>
      <Input 
      name={name} 
      type={type} 
      placeholder={placeholder} 
      error={error}
      {...rest}
      ref={ref}
      />
    </div>
  );
});

export default InputForm;