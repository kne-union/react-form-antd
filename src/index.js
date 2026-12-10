import Form from './Form';
import TreeSelect from './fields/TreeSelect';
import TimePicker from './fields/TimePicker';
import TextArea from './fields/TextArea';
import Switch from './fields/Switch';
import Select from './fields/Select';
import RadioGroup from './fields/RadioGroup';
import RadioGroupOther from './fields/RadioGroupOther';
import InputNumber from './fields/InputNumber';
import Input from './fields/Input';
import DatePickerToday from './fields/DatePickerToday';
import DatePicker from './fields/DatePicker';
import CheckboxGroup from './fields/CheckboxGroup';
import CheckboxGroupOther from './fields/CheckboxGroupOther';
import Checkbox from './fields/Checkbox';
import Cascader from './fields/Cascader';
import Rate from './fields/Rate';
import Slider from './fields/Slider';
import TagInput from './fields/TagInput';

export * from './Form';
export default Form;
export const FormAntd = Form;
export {default as preset} from './preset';
export {FormMobileContext, useFormMobile, useFormIsMobile, FormNestContext, useFormNest} from './mobileContext';
export {default as ResetButton} from './ResetButton';
export {default as SubmitButton} from './SubmitButton';
export {default as CancelButton} from './CancelButton';
export {
    TreeSelect,
    TimePicker,
    TextArea,
    Switch,
    Select,
    RadioGroup,
    RadioGroupOther,
    InputNumber,
    Input,
    DatePickerToday,
    DatePicker,
    CheckboxGroup,
    CheckboxGroupOther,
    Checkbox,
    Cascader,
    Rate,
    Slider,
    TagInput
};

export const fields = {
    TreeSelect,
    TimePicker,
    TextArea,
    Switch,
    Select,
    RadioGroup,
    RadioGroupOther,
    InputNumber,
    Input,
    DatePickerToday,
    DatePicker,
    CheckboxGroup,
    CheckboxGroupOther,
    Checkbox,
    Cascader,
    Rate,
    Slider,
    TagInput
};
