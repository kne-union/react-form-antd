import {Select} from 'antd';
import {hooks} from '@kne/react-form-helper';
import {useIntl} from '@kne/react-intl';
import withLocale from '../withLocale';

const {useOnChange} = hooks;

/**
 * 标签输入：在输入框中按回车或空格将当前文本加入 tag。
 * 基于 antd Select mode="tags"，无候选项时不展开下拉，纯输入体验。
 */
const TagInputInner = (props) => {
    const {formatMessage} = useIntl();
    const {options, children, open, tokenSeparators, suffixIcon, mode, ...rest} = props;
    const hasOptions = !!(options || children);
    const mergedProps = Object.assign(
        {
            fieldName: 'tagInput',
            mode: mode || 'tags',
            tokenSeparators: tokenSeparators || [' '],
            suffixIcon: suffixIcon === undefined ? null : suffixIcon,
            // 无候选项时关闭下拉；有 options/children 或显式传 open 时保留选择体验
            open: open !== undefined ? open : hasOptions ? undefined : false
        },
        rest
    );
    if (options) {
        mergedProps.options = options;
    }
    if (children) {
        mergedProps.children = children;
    }
    const render = useOnChange(
        Object.assign(
            {
                placeholder: formatMessage({id: 'PleaseInput'}, {label: mergedProps.label || ''})
            },
            mergedProps
        )
    );
    return render(Select);
};

TagInputInner.Field = Select;
TagInputInner.Option = Select.Option;
TagInputInner.OptGroup = Select.OptGroup;

const TagInput = withLocale(TagInputInner);

export default TagInput;
