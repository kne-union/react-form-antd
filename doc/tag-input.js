const {TagInput, SubmitButton} = _ReactFormAntd;
const {default: Form} = _ReactFormAntd;
const {Flex, Card, Space} = antd;
const {useState} = React;

const TagInputExample = () => {
    const [formData, setFormData] = useState(null);

    return (
        <Flex vertical gap={24}>
            <Card title="TagInput 标签输入" size="small">
                <Form
                    data={{
                        skills: ['React', 'TypeScript'],
                        keywords: []
                    }}
                    onSubmit={setFormData}
                >
                    <Flex vertical gap={16}>
                        <TagInput
                            name="skills"
                            label="技能标签"
                            rule="REQ"
                            placeholder="输入后按回车或空格添加"
                        />
                        <TagInput
                            name="keywords"
                            label="关键词"
                            placeholder="支持空格 / 回车分词"
                            tokenSeparators={[' ', ',']}
                        />
                        <TagInput
                            name="cities"
                            label="城市（带候选项）"
                            placeholder="可选择或直接输入"
                            options={[
                                {value: '北京', label: '北京'},
                                {value: '上海', label: '上海'},
                                {value: '深圳', label: '深圳'}
                            ]}
                        />
                        <Space>
                            <SubmitButton>提交</SubmitButton>
                        </Space>
                    </Flex>
                </Form>
            </Card>

            {formData && (
                <Card title="表单数据" size="small">
                    <pre style={{background: '#f5f5f5', padding: 12, borderRadius: 4}}>{JSON.stringify(formData, null, 2)}</pre>
                </Card>
            )}
        </Flex>
    );
};

render(<TagInputExample />);
