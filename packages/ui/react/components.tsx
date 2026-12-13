import * as React from 'react';
const classes = (...values: Array<string | undefined | false>) => values.filter(Boolean).join(' ');
type ButtonProps = React.ComponentPropsWithRef<'button'> & { variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' };
export function Button({ variant = 'primary', type = 'button', className, ...props }: ButtonProps) {
  return <button {...props} type={type} className={classes('family-button', 'family-button--'+variant, className)} />;
}
type FieldMeta = { label: string; description?: string; error?: string };
function useField({label, description, error}: FieldMeta, id?: string, describedBy?: string) {
  const generated = React.useId();
  const fieldId = id ?? generated;
  const descriptionId = fieldId+'-description';
  const errorId = fieldId+'-error';
  return {fieldId, descriptionId, errorId, label, description, error, describedBy: [describedBy, description && descriptionId, error && errorId].filter(Boolean).join(' ') || undefined};
}
type FieldState = ReturnType<typeof useField>;
function FieldLayout({field, children}: {field: FieldState; children: React.ReactNode}) {
  return <div className="family-field-layout"><label htmlFor={field.fieldId}>{field.label}</label>{children}{field.description && <p id={field.descriptionId} className="family-field-description">{field.description}</p>}{field.error && <p id={field.errorId} className="family-field-error">{field.error}</p>}</div>;
}
export function Input({label, description, error, id, className, 'aria-describedby': describedBy, 'aria-invalid': invalid, ...props}: React.ComponentPropsWithRef<'input'> & FieldMeta) {
  const field = useField({label,description,error},id,describedBy);
  return <FieldLayout field={field}><input {...props} id={field.fieldId} className={classes('family-field',className)} aria-describedby={field.describedBy} aria-invalid={error ? true : invalid}/></FieldLayout>;
}
export function Select({label, description, error, id, className, 'aria-describedby': describedBy, 'aria-invalid': invalid, children, ...props}: React.ComponentPropsWithRef<'select'> & FieldMeta) {
  const field = useField({label,description,error},id,describedBy);
  return <FieldLayout field={field}><select {...props} id={field.fieldId} className={classes('family-field',className)} aria-describedby={field.describedBy} aria-invalid={error ? true : invalid}>{children}</select></FieldLayout>;
}
export function Textarea({label, description, error, id, className, 'aria-describedby': describedBy, 'aria-invalid': invalid, ...props}: React.ComponentPropsWithRef<'textarea'> & FieldMeta) {
  const field = useField({label,description,error},id,describedBy);
  return <FieldLayout field={field}><textarea {...props} id={field.fieldId} className={classes('family-field',className)} aria-describedby={field.describedBy} aria-invalid={error ? true : invalid}/></FieldLayout>;
}
export function Checkbox({label, description, error, id, className, 'aria-describedby': describedBy, 'aria-invalid': invalid, ...props}: Omit<React.ComponentPropsWithRef<'input'>,'type'|'children'> & FieldMeta) {
  const field = useField({label,description,error},id,describedBy);
  return <div className="family-field-layout"><label className="family-checkbox-label" htmlFor={field.fieldId}><input {...props} type="checkbox" id={field.fieldId} className={classes('family-checkbox',className)} aria-describedby={field.describedBy} aria-invalid={error ? true : invalid}/>{label}</label>{description && <p id={field.descriptionId} className="family-field-description">{description}</p>}{error && <p id={field.errorId} className="family-field-error">{error}</p>}</div>;
}
export function Card({className,...props}: React.ComponentPropsWithRef<'div'>) {
  return <div {...props} className={classes('family-card',className)}/>;
}
type Tone = 'neutral'|'success'|'danger';
export function Badge({tone='neutral',className,...props}: React.ComponentPropsWithRef<'span'> & {tone?:Tone}) {
  return <span {...props} className={classes('family-badge','family-tone--'+tone,className)}/>;
}
export function Alert({tone='neutral',className,role,...props}: React.ComponentPropsWithRef<'div'> & {tone?:Tone}) {
  return <div {...props} role={role ?? (tone==='danger'?'alert':undefined)} className={classes('family-alert','family-tone--'+tone,className)}/>;
}
export function EmptyState({heading,description,action,className,...props}: Omit<React.ComponentPropsWithRef<'div'>,'children'> & {heading:string;description?:string;action?:React.ReactNode}) {
  return <div {...props} className={classes('family-empty-state',className)}><p className="family-empty-heading">{heading}</p>{description && <p>{description}</p>}{action}</div>;
}
