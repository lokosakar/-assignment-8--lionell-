"use client"

import { useState } from 'react';
import { Typography, Button, Divider, Space, Card, Switch } from 'antd';
import { Edit, Trash, X, Sun, Moon } from 'lucide-react';

const { Title, Paragraph, Text } = Typography;

const Profile = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
  };

  const cardStyle = {
    backgroundColor: isDarkMode ? '#1f2937' : '#ffffff',
    borderColor: isDarkMode ? '#374151' : '#e5e7eb',
    color: isDarkMode ? '#e5e7eb' : '#1f2937',
    borderRadius: '1rem',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
  };

  return (
    <div className={`flex min-h-screen items-center justify-center p-4 transition-colors duration-300 ${isDarkMode ? 'bg-gray-900 text-gray-100' : 'bg-gray-100 text-gray-900'}`}>
      <div className="w-full max-w-2xl">
        <header className="flex items-center justify-between py-4">
          <h1 className="text-3xl font-bold">Profile Page</h1>
          <div className="flex items-center space-x-2">
            <Switch
              checkedChildren={<Sun size={16} />}
              unCheckedChildren={<Moon size={16} />}
              checked={isDarkMode}
              onChange={toggleTheme}
            />
            <span className="hidden sm:inline">
              {isDarkMode ? 'Dark Mode' : 'Light Mode'}
            </span>
          </div>
        </header>

        <Card style={cardStyle} className="mb-6">
       
          <Title level={1} className={`!text-3xl sm:!text-4xl ${isDarkMode ? '!text-gray-100' : '!text-gray-900'}`}>lionel</Title>
          <Paragraph className={`${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            lionel ada lah  web developer provesional 
          </Paragraph>
          <Text type="secondary" className={`${isDarkMode ? '!text-gray-400' : ''}`}>based jakarta barat </Text>
          <Divider className={`${isDarkMode ? 'bg-gray-700' : ''}`} />

          <Space size="middle" wrap>
            <Button type="primary" icon={<Edit size={16} />}>Edit</Button>
            <Button danger icon={<Trash size={16} />}>Delete</Button>
            <Button ghost icon={<X size={16} />}>Cancel</Button>
            <Button disabled>Disabled</Button>
          </Space>
          <Divider className={`${isDarkMode ? 'bg-gray-700' : ''}`} />

          
          <Title level={4} className={`${isDarkMode ? '!text-gray-100' : '!text-gray-900'}`}>About Me</Title>
          <Paragraph className={`${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            In her free time, Jane enjoys hiking in the great outdoors, playing the guitar, and reading science fiction novels.
            She is also an avid baker and loves to experiment with new dessert recipes.
          </Paragraph>
          <Paragraph className={`${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            Her professional goals include specializing in user interface (UI) and user experience (UX) design and
            contributing to open-source projects.
          </Paragraph>
        </Card>

       
        <Card style={cardStyle} className="text-center">
          <Space direction="vertical" className="w-full">
            <Text copyable={{ text: 'jane.doe@example.com' }} className={`${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              Email: <span className="underline">lionel.@example.com</span>
            </Text>
            <Text editable={{ tooltip: 'Click to edit' }} className={`${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              My favorite quote is, "The best way to predict the future is to create it."
            </Text>
          </Space>
        </Card>
      </div>
    </div>
  );
};

export default Profile;
