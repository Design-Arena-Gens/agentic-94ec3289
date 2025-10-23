import './App.css'
import { Brain, BookOpen, TrendingUp, Users, Cpu, Network, Database, Zap } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <header className="bg-black/30 backdrop-blur-md border-b border-purple-500/20 sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Brain className="w-8 h-8 text-purple-400" />
            <h1 className="text-2xl font-bold text-white">ML Research Hub</h1>
          </div>
          <nav className="flex gap-6">
            <a href="#overview" className="text-gray-300 hover:text-purple-400 transition-colors">Overview</a>
            <a href="#topics" className="text-gray-300 hover:text-purple-400 transition-colors">Topics</a>
            <a href="#applications" className="text-gray-300 hover:text-purple-400 transition-colors">Applications</a>
          </nav>
        </div>
      </header>

      <section className="relative py-20 px-6">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-5xl font-bold text-white mb-6">
              Exploring the Frontiers of Machine Learning
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Comprehensive research and insights into artificial intelligence, neural networks, and the future of intelligent systems
            </p>
            <div className="flex gap-4 justify-center">
              <Button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-6 text-lg">
                <BookOpen className="w-5 h-5 mr-2" />
                Start Learning
              </Button>
              <Button variant="outline" className="border-purple-400 text-purple-400 hover:bg-purple-400/10 px-8 py-6 text-lg">
                <TrendingUp className="w-5 h-5 mr-2" />
                View Research
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="overview" className="py-16 px-6">
        <div className="container mx-auto">
          <h3 className="text-3xl font-bold text-white text-center mb-12">What is Machine Learning?</h3>
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <Card className="bg-slate-800/50 border-purple-500/20 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Brain className="w-6 h-6 text-purple-400" />
                  Definition
                </CardTitle>
              </CardHeader>
              <CardContent className="text-gray-300">
                <p>Machine Learning is a subset of artificial intelligence that enables systems to learn and improve from experience without being explicitly programmed. It focuses on developing algorithms that can access data and use it to learn for themselves.</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-purple-500/20 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Cpu className="w-6 h-6 text-purple-400" />
                  Core Concepts
                </CardTitle>
              </CardHeader>
              <CardContent className="text-gray-300">
                <p>ML systems use statistical techniques to give computers the ability to learn patterns from data. Key concepts include training data, features, models, predictions, and continuous optimization through feedback loops.</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-purple-500/20 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Network className="w-6 h-6 text-purple-400" />
                  Neural Networks
                </CardTitle>
              </CardHeader>
              <CardContent className="text-gray-300">
                <p>Inspired by biological neural networks, artificial neural networks consist of interconnected nodes that process information. Deep learning uses multiple layers to progressively extract higher-level features from raw input.</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-purple-500/20 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Database className="w-6 h-6 text-purple-400" />
                  Data-Driven Approach
                </CardTitle>
              </CardHeader>
              <CardContent className="text-gray-300">
                <p>The quality and quantity of training data directly impact model performance. Modern ML systems leverage big data, requiring sophisticated data preprocessing, augmentation, and validation techniques.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="topics" className="py-16 px-6 bg-black/20">
        <div className="container mx-auto max-w-6xl">
          <h3 className="text-3xl font-bold text-white text-center mb-12">Key Research Areas</h3>
          
          <Tabs defaultValue="supervised" className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-slate-800/50">
              <TabsTrigger value="supervised" className="data-[state=active]:bg-purple-600">Supervised Learning</TabsTrigger>
              <TabsTrigger value="unsupervised" className="data-[state=active]:bg-purple-600">Unsupervised Learning</TabsTrigger>
              <TabsTrigger value="reinforcement" className="data-[state=active]:bg-purple-600">Reinforcement Learning</TabsTrigger>
            </TabsList>
            
            <TabsContent value="supervised" className="mt-6">
              <Card className="bg-slate-800/50 border-purple-500/20">
                <CardHeader>
                  <CardTitle className="text-white">Supervised Learning</CardTitle>
                  <CardDescription className="text-gray-400">Learning from labeled data</CardDescription>
                </CardHeader>
                <CardContent className="text-gray-300 space-y-4">
                  <p>Supervised learning algorithms learn from labeled training data, where each example is paired with an output label. The algorithm learns to map inputs to outputs based on these examples.</p>
                  <div className="grid md:grid-cols-2 gap-4 mt-4">
                    <div className="bg-slate-900/50 p-4 rounded-lg">
                      <h4 className="font-semibold text-purple-400 mb-2">Classification</h4>
                      <p className="text-sm">Predicting discrete categories (e.g., spam detection, image recognition, medical diagnosis)</p>
                    </div>
                    <div className="bg-slate-900/50 p-4 rounded-lg">
                      <h4 className="font-semibold text-purple-400 mb-2">Regression</h4>
                      <p className="text-sm">Predicting continuous values (e.g., price prediction, weather forecasting, stock market analysis)</p>
                    </div>
                  </div>
                  <p className="text-sm italic">Common algorithms: Linear Regression, Logistic Regression, Decision Trees, Random Forests, Support Vector Machines, Neural Networks</p>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="unsupervised" className="mt-6">
              <Card className="bg-slate-800/50 border-purple-500/20">
                <CardHeader>
                  <CardTitle className="text-white">Unsupervised Learning</CardTitle>
                  <CardDescription className="text-gray-400">Discovering patterns in unlabeled data</CardDescription>
                </CardHeader>
                <CardContent className="text-gray-300 space-y-4">
                  <p>Unsupervised learning works with unlabeled data, finding hidden patterns and structures without predefined categories. The algorithm explores the data to discover inherent groupings.</p>
                  <div className="grid md:grid-cols-2 gap-4 mt-4">
                    <div className="bg-slate-900/50 p-4 rounded-lg">
                      <h4 className="font-semibold text-purple-400 mb-2">Clustering</h4>
                      <p className="text-sm">Grouping similar data points (e.g., customer segmentation, document organization, anomaly detection)</p>
                    </div>
                    <div className="bg-slate-900/50 p-4 rounded-lg">
                      <h4 className="font-semibold text-purple-400 mb-2">Dimensionality Reduction</h4>
                      <p className="text-sm">Reducing feature space while preserving information (e.g., data visualization, feature extraction, compression)</p>
                    </div>
                  </div>
                  <p className="text-sm italic">Common algorithms: K-Means, Hierarchical Clustering, DBSCAN, PCA, t-SNE, Autoencoders</p>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="reinforcement" className="mt-6">
              <Card className="bg-slate-800/50 border-purple-500/20">
                <CardHeader>
                  <CardTitle className="text-white">Reinforcement Learning</CardTitle>
                  <CardDescription className="text-gray-400">Learning through interaction and feedback</CardDescription>
                </CardHeader>
                <CardContent className="text-gray-300 space-y-4">
                  <p>Reinforcement learning involves an agent learning to make decisions by interacting with an environment. The agent receives rewards or penalties based on its actions and learns to maximize cumulative rewards.</p>
                  <div className="grid md:grid-cols-2 gap-4 mt-4">
                    <div className="bg-slate-900/50 p-4 rounded-lg">
                      <h4 className="font-semibold text-purple-400 mb-2">Key Components</h4>
                      <p className="text-sm">Agent, Environment, State, Action, Reward, Policy - working together to optimize decision-making</p>
                    </div>
                    <div className="bg-slate-900/50 p-4 rounded-lg">
                      <h4 className="font-semibold text-purple-400 mb-2">Applications</h4>
                      <p className="text-sm">Game playing (AlphaGo), robotics, autonomous vehicles, resource management, recommendation systems</p>
                    </div>
                  </div>
                  <p className="text-sm italic">Common algorithms: Q-Learning, Deep Q-Networks (DQN), Policy Gradients, Actor-Critic, Proximal Policy Optimization (PPO)</p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <section id="applications" className="py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <h3 className="text-3xl font-bold text-white text-center mb-12">Real-World Applications</h3>
          
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="bg-gradient-to-br from-purple-900/50 to-slate-800/50 border-purple-500/20 backdrop-blur hover:scale-105 transition-transform">
              <CardHeader>
                <Zap className="w-12 h-12 text-yellow-400 mb-2" />
                <CardTitle className="text-white">Computer Vision</CardTitle>
              </CardHeader>
              <CardContent className="text-gray-300">
                <p className="mb-4">Enabling machines to interpret and understand visual information from the world.</p>
                <ul className="text-sm space-y-2">
                  <li>• Facial recognition systems</li>
                  <li>• Medical image analysis</li>
                  <li>• Autonomous vehicle perception</li>
                  <li>• Object detection and tracking</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-blue-900/50 to-slate-800/50 border-blue-500/20 backdrop-blur hover:scale-105 transition-transform">
              <CardHeader>
                <BookOpen className="w-12 h-12 text-blue-400 mb-2" />
                <CardTitle className="text-white">Natural Language Processing</CardTitle>
              </CardHeader>
              <CardContent className="text-gray-300">
                <p className="mb-4">Teaching machines to understand, interpret, and generate human language.</p>
                <ul className="text-sm space-y-2">
                  <li>• Language translation</li>
                  <li>• Sentiment analysis</li>
                  <li>• Chatbots and virtual assistants</li>
                  <li>• Text summarization</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-green-900/50 to-slate-800/50 border-green-500/20 backdrop-blur hover:scale-105 transition-transform">
              <CardHeader>
                <Users className="w-12 h-12 text-green-400 mb-2" />
                <CardTitle className="text-white">Recommendation Systems</CardTitle>
              </CardHeader>
              <CardContent className="text-gray-300">
                <p className="mb-4">Personalizing user experiences through intelligent content suggestions.</p>
                <ul className="text-sm space-y-2">
                  <li>• E-commerce product recommendations</li>
                  <li>• Streaming service content</li>
                  <li>• Social media feeds</li>
                  <li>• News article curation</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-black/20">
        <div className="container mx-auto max-w-4xl">
          <h3 className="text-3xl font-bold text-white text-center mb-8">Current Trends & Future Directions</h3>
          
          <div className="space-y-6">
            <Card className="bg-slate-800/50 border-purple-500/20">
              <CardHeader>
                <CardTitle className="text-white">Large Language Models (LLMs)</CardTitle>
              </CardHeader>
              <CardContent className="text-gray-300">
                <p>Transformer-based models like GPT, BERT, and their successors are revolutionizing natural language understanding and generation. These models demonstrate emergent capabilities at scale, including reasoning, code generation, and multi-modal understanding.</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-purple-500/20">
              <CardHeader>
                <CardTitle className="text-white">Explainable AI (XAI)</CardTitle>
              </CardHeader>
              <CardContent className="text-gray-300">
                <p>As ML systems become more complex, understanding their decision-making processes becomes crucial. XAI research focuses on making model predictions interpretable and transparent, especially in high-stakes domains like healthcare and finance.</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-purple-500/20">
              <CardHeader>
                <CardTitle className="text-white">Federated Learning</CardTitle>
              </CardHeader>
              <CardContent className="text-gray-300">
                <p>Training models across decentralized devices while keeping data localized addresses privacy concerns. This approach enables collaborative learning without centralizing sensitive information, crucial for healthcare and mobile applications.</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-purple-500/20">
              <CardHeader>
                <CardTitle className="text-white">Edge AI</CardTitle>
              </CardHeader>
              <CardContent className="text-gray-300">
                <p>Deploying ML models on edge devices enables real-time inference with reduced latency and improved privacy. Techniques like model compression, quantization, and neural architecture search make powerful AI accessible on resource-constrained devices.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-16 px-6">
        <div className="container mx-auto max-w-4xl">
          <h3 className="text-3xl font-bold text-white text-center mb-8">Challenges & Ethical Considerations</h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="bg-red-900/20 border-red-500/20">
              <CardHeader>
                <CardTitle className="text-white">Bias and Fairness</CardTitle>
              </CardHeader>
              <CardContent className="text-gray-300">
                <p>ML models can perpetuate or amplify biases present in training data, leading to unfair outcomes. Ensuring fairness across different demographic groups requires careful data curation, algorithmic adjustments, and continuous monitoring.</p>
              </CardContent>
            </Card>

            <Card className="bg-red-900/20 border-red-500/20">
              <CardHeader>
                <CardTitle className="text-white">Data Privacy</CardTitle>
              </CardHeader>
              <CardContent className="text-gray-300">
                <p>Training ML models often requires large amounts of personal data, raising privacy concerns. Techniques like differential privacy, secure multi-party computation, and federated learning help protect individual privacy while enabling model development.</p>
              </CardContent>
            </Card>

            <Card className="bg-red-900/20 border-red-500/20">
              <CardHeader>
                <CardTitle className="text-white">Model Robustness</CardTitle>
              </CardHeader>
              <CardContent className="text-gray-300">
                <p>ML models can be vulnerable to adversarial attacks and may fail unexpectedly on out-of-distribution data. Research in adversarial training, robustness certification, and uncertainty quantification aims to build more reliable systems.</p>
              </CardContent>
            </Card>

            <Card className="bg-red-900/20 border-red-500/20">
              <CardHeader>
                <CardTitle className="text-white">Environmental Impact</CardTitle>
              </CardHeader>
              <CardContent className="text-gray-300">
                <p>Training large ML models requires significant computational resources and energy consumption. Green AI initiatives focus on developing more efficient algorithms, optimizing hardware utilization, and measuring carbon footprints.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <footer className="bg-black/40 border-t border-purple-500/20 py-8 px-6">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Brain className="w-6 h-6 text-purple-400" />
            <span className="text-white font-semibold">ML Research Hub</span>
          </div>
          <p className="text-gray-400 text-sm">
            Advancing the understanding and application of machine learning technologies
          </p>
          <p className="text-gray-500 text-xs mt-4">
            © 2025 ML Research Hub. Educational resource for machine learning research.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
