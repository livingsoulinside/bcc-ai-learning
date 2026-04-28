export const courseData = {
  translations: {
    en: {
      hero_title: 'Master AI Fundamentals',
      hero_subtitle: 'Learn practical AI skills in bite-sized lessons',
      lessons_completed: 'lessons completed',
      back: 'Back',
      mark_complete: 'Mark as Complete',
      unlock_premium: 'Unlock Premium',
      unlock_now: 'Unlock Premium Access',
      premium_title: '🔒 Premium Content Locked',
      premium_subtitle: 'Unlock advanced modules to accelerate your learning',
      feature_1: 'Advanced AI Modules',
      feature_2: 'Interactive Challenges',
      feature_3: 'AI Chat Assistant',
      demo_mode: '(Demo: Click to unlock)',
      premium_status: 'Premium Status',
      profile_title: 'Your Learning Profile',
      profile_message: 'Track your progress and achievements',
      reset_progress: 'Reset All Progress',
    },
    zh: {
      hero_title: '掌握 AI 基础知识',
      hero_subtitle: '通过简洁的课程学习实用的 AI 技能',
      lessons_completed: '课程已完成',
      back: '返回',
      mark_complete: '标记为已完成',
      unlock_premium: '解锁高级',
      unlock_now: '解锁高级课程',
      premium_title: '🔒 高级内容已锁定',
      premium_subtitle: '解锁高级模块以加快学习进度',
      feature_1: '高级 AI 模块',
      feature_2: '交互式挑战',
      feature_3: 'AI 聊天助手',
      demo_mode: '(演示：点击解锁)',
      premium_status: '高级状态',
      profile_title: '学习档案',
      profile_message: '追踪您的进度和成就',
      reset_progress: '重置所有进度',
    },
  },
  modules: [
    {
      id: 'free-1',
      title_en: 'AI Essentials',
      title_zh: 'AI 基础知识',
      description_en: 'Master the fundamentals of AI',
      description_zh: '掌握 AI 的基础知识',
      premium: false,
      lessons: [
        {
          id: 1,
          title_en: 'What is Artificial Intelligence?',
          title_zh: '什么是人工智能？',
          description_en: 'Introduction to AI concepts',
          description_zh: 'AI 概念简介',
          content_en: `
            <strong>Artificial Intelligence (AI)</strong> is the simulation of human intelligence by machines, especially computer systems.
            <br><br>
            <h4>Key Concepts:</h4>
            <strong>Machine Learning:</strong> Systems that learn from data<br>
            <strong>Deep Learning:</strong> Neural networks with multiple layers<br>
            <strong>Natural Language Processing:</strong> Understanding human language
            <br><br>
            <h4>Real-World Applications:</h4>
            • Virtual assistants (Siri, Alexa)<br>
            • Recommendation systems (Netflix, Spotify)<br>
            • Autonomous vehicles<br>
            • Medical diagnosis tools
            <br><br>
            AI is transforming every industry. Understanding these basics will help you navigate this rapidly evolving field.
          `,
          content_zh: `
            <strong>人工智能 (AI)</strong> 是由机器（尤其是计算机系统）模拟的人类智能。
            <br><br>
            <h4>关键概念：</h4>
            <strong>机器学习：</strong> 从数据中学习的系统<br>
            <strong>深度学习：</strong> 具有多层的神经网络<br>
            <strong>自然语言处理：</strong> 理解人类语言
            <br><br>
            <h4>现实应用：</h4>
            • 虚拟助手（Siri、Alexa）<br>
            • 推荐系统（Netflix、Spotify）<br>
            • 自动驾驶汽车<br>
            • 医学诊断工具
            <br><br>
            AI 正在改变每个行业。理解这些基础知识将帮助您驾驭这个快速发展的领域。
          `,
        },
        {
          id: 2,
          title_en: 'Machine Learning Basics',
          title_zh: '机器学习基础',
          description_en: 'Understand how machines learn',
          description_zh: '了解机器如何学习',
          content_en: `
            <strong>Machine Learning</strong> enables computers to learn from data without explicit programming.
            <br><br>
            <h4>Three Main Types:</h4>
            <strong>Supervised Learning:</strong> Learning from labeled data<br>
            <strong>Unsupervised Learning:</strong> Finding patterns in unlabeled data<br>
            <strong>Reinforcement Learning:</strong> Learning through rewards and penalties
            <br><br>
            <h4>The Learning Process:</h4>
            1. Collect data<br>
            2. Preprocess and clean data<br>
            3. Choose a model<br>
            4. Train the model<br>
            5. Evaluate performance<br>
            6. Deploy and monitor
            <br><br>
            Machine Learning powers many modern applications, from spam filters to facial recognition.
          `,
          content_zh: `
            <strong>机器学习</strong> 使计算机能够从数据中学习，无需显式编程。
            <br><br>
            <h4>三种主要类型：</h4>
            <strong>监督学习：</strong> 从标记数据中学习<br>
            <strong>无监督学习：</strong> 在未标记的数据中查找模式<br>
            <strong>强化学习：</strong> 通过奖励和惩罚进行学习
            <br><br>
            <h4>学习过程：</h4>
            1. 收集数据<br>
            2. 预处理和清洁数据<br>
            3. 选择模型<br>
            4. 训练模型<br>
            5. 评估性能<br>
            6. 部署和监控
            <br><br>
            机器学习推动了许多现代应用，从垃圾邮件过滤器到面部识别。
          `,
        },
        {
          id: 3,
          title_en: 'Neural Networks',
          title_zh: '神经网络',
          description_en: 'Deep dive into neural networks',
          description_zh: '深入了解神经网络',
          content_en: `
            <strong>Neural Networks</strong> are inspired by biological brains and consist of interconnected layers of artificial neurons.
            <br><br>
            <h4>Structure:</h4>
            <strong>Input Layer:</strong> Receives data<br>
            <strong>Hidden Layers:</strong> Process information<br>
            <strong>Output Layer:</strong> Produces results
            <br><br>
            <h4>How They Work:</h4>
            Each neuron receives inputs, applies weights, and fires if threshold is met. This process repeats across layers, allowing the network to learn complex patterns.
            <br><br>
            <h4>Activation Functions:</h4>
            • ReLU (Rectified Linear Unit)<br>
            • Sigmoid<br>
            • Tanh
            <br><br>
            Neural networks excel at image recognition, language translation, and game playing.
          `,
          content_zh: `
            <strong>神经网络</strong> 受生物大脑启发，由相互连接的人工神经元层组成。
            <br><br>
            <h4>结构：</h4>
            <strong>输入层：</strong> 接收数据<br>
            <strong>隐藏层：</strong> 处理信息<br>
            <strong>输出层：</strong> 产生结果
            <br><br>
            <h4>工作方式：</h4>
            每个神经元接收输入、应用权重，如果达到阈值则激发。这个过程在各层重复，使网络能够学习复杂的模式。
            <br><br>
            <h4>激活函数：</h4>
            • ReLU（整流线性单元）<br>
            • Sigmoid<br>
            • Tanh
            <br><br>
            神经网络擅长图像识别、语言翻译和游戏玩法。
          `,
        },
        {
          id: 4,
          title_en: 'Natural Language Processing',
          title_zh: '自然语言处理',
          description_en: 'AI understanding human language',
          description_zh: 'AI 理解人类语言',
          content_en: `
            <strong>Natural Language Processing (NLP)</strong> enables machines to understand, interpret, and generate human language.
            <br><br>
            <h4>Key NLP Tasks:</h4>
            <strong>Sentiment Analysis:</strong> Determining emotional tone<br>
            <strong>Machine Translation:</strong> Converting between languages<br>
            <strong>Text Classification:</strong> Categorizing text documents<br>
            <strong>Named Entity Recognition:</strong> Identifying people, places, and things
            <br><br>
            <h4>Modern NLP Technologies:</h4>
            • Transformers (BERT, GPT)<br>
            • Word embeddings (Word2Vec)<br>
            • Attention mechanisms
            <br><br>
            NLP powers chatbots, translation services, and voice assistants. It's one of the fastest-growing areas in AI.
          `,
          content_zh: `
            <strong>自然语言处理 (NLP)</strong> 使机器能够理解、解释和生成人类语言。
            <br><br>
            <h4>关键 NLP 任务：</h4>
            <strong>情感分析：</strong> 确定情感语气<br>
            <strong>机器翻译：</strong> 在语言之间转换<br>
            <strong>文本分类：</strong> 分类文本文档<br>
            <strong>命名实体识别：</strong> 识别人物、地点和事物
            <br><br>
            <h4>现代 NLP 技术：</h4>
            • Transformers（BERT、GPT）<br>
            • 词嵌入（Word2Vec）<br>
            • 注意力机制
            <br><br>
            NLP 推动了聊天机器人、翻译服务和语音助手。它是 AI 中增长最快的领域之一。
          `,
        },
        {
          id: 5,
          title_en: 'Ethical AI & Future',
          title_zh: '伦理 AI 与未来',
          description_en: 'Responsible AI development',
          description_zh: '负责任的 AI 开发',
          content_en: `
            <strong>Ethical AI</strong> ensures AI systems are fair, transparent, accountable, and beneficial to society.
            <br><br>
            <h4>Key Ethical Considerations:</h4>
            <strong>Bias & Fairness:</strong> Ensuring AI doesn't discriminate<br>
            <strong>Transparency:</strong> Making AI decisions explainable<br>
            <strong>Privacy:</strong> Protecting user data<br>
            <strong>Accountability:</strong> Clear responsibility for AI actions
            <br><br>
            <h4>Future Trends:</h4>
            • Artificial General Intelligence (AGI)<br>
            • Quantum AI<br>
            • Edge AI (on-device computing)<br>
            • Human-AI collaboration
            <br><br>
            As AI becomes more powerful, responsible development is critical. Stay informed and contribute to building better AI systems!
          `,
          content_zh: `
            <strong>伦理 AI</strong> 确保 AI 系统公平、透明、可问责，并对社会有益。
            <br><br>
            <h4>关键伦理考虑：</h4>
            <strong>偏差与公平性：</strong> 确保 AI 不歧视<br>
            <strong>透明度：</strong> 使 AI 决策可解释<br>
            <strong>隐私：</strong> 保护用户数据<br>
            <strong>问责制：</strong> 为 AI 行为明确负责
            <br><br>
            <h4>未来趋势：</h4>
            • 通用人工智能（AGI）<br>
            • 量子 AI<br>
            • 边缘 AI（设备上计算）<br>
            • 人机协作
            <br><br>
            随着 AI 变得更加强大，负责任的开发至关重要。保持知情并为构建更好的 AI 系统做出贡献！
          `,
        },
      ],
    },
    {
      id: 'premium-1',
      title_en: 'Advanced AI Techniques',
      title_zh: '高级 AI 技术',
      description_en: 'Deep learning & advanced algorithms',
      description_zh: '深度学习和高级算法',
      premium: true,
      lessons: [
        {
          id: 1,
          title_en: 'Convolutional Neural Networks',
          title_zh: '卷积神经网络',
          description_en: 'Image processing with CNNs',
          description_zh: '使用 CNN 进行图像处理',
          content_en: '🔒 Premium content - Unlock to view',
          content_zh: '🔒 高级内容 - 解锁查看',
        },
      ],
    },
    {
      id: 'premium-2',
      title_en: 'AI Projects & Deployment',
      title_zh: 'AI 项目与部署',
      description_en: 'Real-world AI applications',
      description_zh: '真实的 AI 应用',
      premium: true,
      lessons: [
        {
          id: 1,
          title_en: 'Building Your First ML Model',
          title_zh: '构建您的第一个 ML 模型',
          description_en: 'Step-by-step guide',
          description_zh: '分步指南',
          content_en: '🔒 Premium content - Unlock to view',
          content_zh: '🔒 高级内容 - 解锁查看',
        },
      ],
    },
  ],
}
