// Generated from the course schedules; links verified against each paper's page.
export type Role = 'Advocate' | 'Presented' | 'Discussion lead'

export interface Paper {
  title: string
  href: string
  venue: string
  role?: Role
}

export interface Session {
  topic: string
  note?: string
  papers: Array<Paper>
}

export interface Theme {
  name: string
  sessions: Array<Session>
}

export interface Instructor {
  name: string
  href: string
}

export interface Course {
  id: string
  code: string
  name: string
  term: string
  instructor: Instructor
  themes: Array<Theme>
}

export const courses: Array<Course> = [
  {
    id: 'mlsys',
    code: 'CS 8803 SMR',
    name: 'Machine Learning Systems',
    term: 'Fall 2026',
    instructor: {
      name: 'Alexey Tumanov',
      href: 'https://faculty.cc.gatech.edu/~atumanov/',
    },
    themes: [
      {
        name: 'Foundations',
        sessions: [
          {
            topic: 'Tour de SysML 2026',
            papers: [
              {
                title: 'Hidden Technical Debt in Machine Learning Systems',
                href: 'https://proceedings.neurips.cc/paper_files/paper/2015/hash/86df7dcfd896fcaf2674f757a2463eba-Abstract.html',
                venue: 'NeurIPS 2015',
              },
              {
                title: 'A Berkeley View of Systems Challenges for AI',
                href: 'https://arxiv.org/abs/1712.05855',
                venue: 'arXiv 2017',
              },
            ],
          },
          {
            topic: 'Big ideas from ML and systems',
            papers: [
              {
                title: 'A Few Useful Things to Know About Machine Learning',
                href: 'https://doi.org/10.1145/2347736.2347755',
                venue: 'CACM 2012',
              },
            ],
          },
          {
            topic: 'ML lifecycle',
            papers: [
              {
                title: 'TFX: A TensorFlow-Based Production-Scale Machine Learning Platform',
                href: 'https://doi.org/10.1145/3097983.3098021',
                venue: 'KDD 2017',
              },
            ],
          },
        ],
      },
      {
        name: 'Deep learning frameworks',
        sessions: [
          {
            topic: 'DL frameworks war: PyTorch vs TensorFlow',
            papers: [
              {
                title: 'TensorFlow: A System for Large-Scale Machine Learning',
                href: 'https://www.usenix.org/conference/osdi16/technical-sessions/presentation/abadi',
                venue: 'OSDI 2016',
              },
              {
                title: 'PyTorch: An Imperative Style, High-Performance Deep Learning Library',
                href: 'https://proceedings.neurips.cc/paper_files/paper/2019/hash/bdbca288fee7f92f2bfa9f7012727740-Abstract.html',
                venue: 'NeurIPS 2019',
              },
            ],
          },
          {
            topic: 'DL frameworks, gen 2.0',
            papers: [
              {
                title: 'Triton: An Intermediate Language and Compiler for Tiled Neural Network Computations',
                href: 'https://doi.org/10.1145/3315508.3329973',
                venue: 'MAPL 2019',
              },
              {
                title: 'PyTorch 2: Faster Machine Learning Through Dynamic Python Bytecode Transformation and Graph Compilation',
                href: 'https://doi.org/10.1145/3620665.3640366',
                venue: 'ASPLOS 2024',
                role: 'Advocate',
              },
            ],
          },
          {
            topic: 'General ML frameworks',
            papers: [
              {
                title: 'Ray: A Distributed Framework for Emerging AI Applications',
                href: 'https://www.usenix.org/conference/osdi18/presentation/moritz',
                venue: 'OSDI 2018',
              },
              {
                title: 'MXNet: A Flexible and Efficient Machine Learning Library for Heterogeneous Distributed Systems',
                href: 'https://arxiv.org/abs/1512.01274',
                venue: 'arXiv 2015',
              },
              {
                title: 'XGBoost: A Scalable Tree Boosting System',
                href: 'https://doi.org/10.1145/2939672.2939785',
                venue: 'KDD 2016',
              },
            ],
          },
        ],
      },
      {
        name: 'Training at scale',
        sessions: [
          {
            topic: 'Training large models',
            papers: [
              {
                title: 'Scaling Laws for Neural Language Models',
                href: 'https://arxiv.org/abs/2001.08361',
                venue: 'arXiv 2020',
              },
              {
                title: 'PyTorch Distributed: Experiences on Accelerating Data Parallel Training',
                href: 'https://doi.org/10.14778/3415478.3415530',
                venue: 'VLDB 2020',
              },
            ],
          },
          {
            topic: 'Breaking scaling boundaries',
            papers: [
              {
                title: 'ZeRO: Memory Optimizations Toward Training Trillion Parameter Models',
                href: 'https://arxiv.org/abs/1910.02054',
                venue: 'SC 2020',
              },
              {
                title: 'Efficient Large-Scale Language Model Training on GPU Clusters Using Megatron-LM',
                href: 'https://doi.org/10.1145/3458817.3476209',
                venue: 'SC 2021',
              },
            ],
          },
          {
            topic: 'Building automated distributed training systems',
            papers: [
              {
                title: 'Alpa: Automating Inter- and Intra-Operator Parallelism for Distributed Deep Learning',
                href: 'https://www.usenix.org/conference/osdi22/presentation/zheng-lianmin',
                venue: 'OSDI 2022',
              },
              {
                title: 'Varuna: Scalable, Low-cost Training of Massive Deep Learning Models',
                href: 'https://doi.org/10.1145/3492321.3519584',
                venue: 'EuroSys 2022',
              },
            ],
          },
          {
            topic: 'Distributed training',
            papers: [
              {
                title: 'Beyond Data and Model Parallelism for Deep Neural Networks',
                href: 'https://proceedings.mlsys.org/paper_files/paper/2019/hash/b422680f3db0986ddd7f8f126baaf0fa-Abstract.html',
                venue: 'MLSys 2019',
              },
              {
                title: 'BlueConnect: Decomposing All-Reduce for Deep Learning on Heterogeneous Network Hierarchy',
                href: 'https://ieeexplore.ieee.org/abstract/document/8868152',
                venue: 'IBM JRD 2019',
              },
              {
                title: 'EFLOPS: Algorithm and System Co-Design for a High Performance Distributed Training Platform',
                href: 'https://doi.org/10.1109/HPCA47549.2020.00056',
                venue: 'HPCA 2020',
              },
              {
                title: 'An In-Network Architecture for Accelerating Shared-Memory Multiprocessor Collectives',
                href: 'https://doi.org/10.1109/ISCA45697.2020.00085',
                venue: 'ISCA 2020',
              },
            ],
          },
          {
            topic: 'Hyperparameter optimization',
            papers: [
              {
                title: 'Optuna: A Next-generation Hyperparameter Optimization Framework',
                href: 'https://doi.org/10.1145/3292500.3330701',
                venue: 'KDD 2019',
              },
              {
                title: 'RubberBand: Cloud-based Hyperparameter Tuning',
                href: 'https://doi.org/10.1145/3447786.3456245',
                venue: 'EuroSys 2021',
              },
            ],
          },
          {
            topic: 'Distributed reinforcement learning',
            papers: [
              {
                title: 'Distributed Prioritized Experience Replay',
                href: 'https://openreview.net/forum?id=H1Dy---0Z',
                venue: 'ICLR 2018',
              },
            ],
          },
        ],
      },
      {
        name: 'Prediction serving',
        sessions: [
          {
            topic: 'Prediction serving: abstractions and composition',
            papers: [
              {
                title: 'Serving DNNs like Clockwork: Performance Predictability from the Bottom Up',
                href: 'https://www.usenix.org/conference/osdi20/presentation/gujarati',
                venue: 'OSDI 2020',
              },
              {
                title: 'InferLine: Latency-Aware Provisioning and Scaling for Prediction Serving Pipelines',
                href: 'https://doi.org/10.1145/3419111.3421285',
                venue: 'SoCC 2020',
              },
            ],
          },
          {
            topic: 'Prediction serving, gen 2.0: model zoo',
            papers: [
              {
                title: 'INFaaS: Automated Model-less Inference Serving',
                href: 'https://www.usenix.org/conference/atc21/presentation/romero',
                venue: 'ATC 2021',
              },
              {
                title: 'SuperServe: Fine-Grained Inference Serving for Unpredictable Workloads',
                href: 'https://www.usenix.org/conference/nsdi25/presentation/khare',
                venue: 'NSDI 2025',
              },
            ],
          },
        ],
      },
      {
        name: 'Scheduling and resource management',
        sessions: [
          {
            topic: 'Managing resources for DL training',
            papers: [
              {
                title: 'Gandiva: Introspective Cluster Scheduling for Deep Learning',
                href: 'https://www.usenix.org/conference/osdi18/presentation/xiao',
                venue: 'OSDI 2018',
              },
              {
                title: 'MLaaS in the Wild: Workload Analysis and Scheduling in Large-Scale Heterogeneous GPU Clusters',
                href: 'https://www.usenix.org/conference/nsdi22/presentation/weng',
                venue: 'NSDI 2022',
              },
            ],
          },
          {
            topic: 'Optimizing resource allocation',
            papers: [
              {
                title: 'TetriSched: Global Rescheduling with Adaptive Plan-Ahead in Dynamic Heterogeneous Clusters',
                href: 'https://doi.org/10.1145/2901318.2901355',
                venue: 'EuroSys 2016',
              },
              {
                title: 'Heterogeneity-Aware Cluster Scheduling Policies for Deep Learning Workloads',
                href: 'https://www.usenix.org/conference/osdi20/presentation/narayanan-deepak',
                venue: 'OSDI 2020',
              },
            ],
          },
          {
            topic: 'Resource management for ML',
            papers: [
              {
                title: 'Building Scalable and Flexible Cluster Managers Using Declarative Programming',
                href: 'https://www.usenix.org/conference/osdi20/presentation/suresh',
                venue: 'OSDI 2020',
              },
              {
                title: 'ESCHER: Expressive Scheduling with Ephemeral Resources',
                href: 'https://doi.org/10.1145/3542929.3563498',
                venue: 'SoCC 2022',
              },
            ],
          },
          {
            topic: 'Serverless frameworks for ML',
            papers: [
              {
                title: 'Serverless Computing: One Step Forward, Two Steps Back',
                href: 'https://www.cidrdb.org/cidr2019/papers/p119-hellerstein-cidr19.pdf',
                venue: 'CIDR 2019',
              },
              {
                title: 'Towards Demystifying Serverless Machine Learning Training',
                href: 'https://doi.org/10.1145/3448016.3459240',
                venue: 'SIGMOD 2021',
              },
            ],
          },
        ],
      },
      {
        name: 'LLM inference',
        sessions: [
          {
            topic: 'Serving LLMs: foundations',
            papers: [
              {
                title: 'Orca: A Distributed Serving System for Transformer-Based Generative Models',
                href: 'https://www.usenix.org/conference/osdi22/presentation/yu',
                venue: 'OSDI 2022',
              },
              {
                title: 'Efficient Memory Management for Large Language Model Serving with PagedAttention',
                href: 'https://doi.org/10.1145/3600006.3613165',
                venue: 'SOSP 2023',
              },
            ],
          },
          {
            topic: 'Serving LLMs: low latency',
            papers: [
              {
                title: 'Taming Throughput-Latency Tradeoff in LLM Inference with Sarathi-Serve',
                href: 'https://www.usenix.org/conference/osdi24/presentation/agrawal',
                venue: 'OSDI 2024',
              },
              {
                title: 'DistServe: Disaggregating Prefill and Decoding for Goodput-optimized Large Language Model Serving',
                href: 'https://www.usenix.org/conference/osdi24/presentation/zhong-yinmin',
                venue: 'OSDI 2024',
              },
            ],
          },
          {
            topic: 'Systems support for long context',
            papers: [
              {
                title: 'No Request Left Behind: Tackling Heterogeneity in Long-Context LLM Inference with Medha',
                href: 'https://doi.org/10.1145/3815789.3827962',
                venue: 'SoCC 2026',
              },
              {
                title: 'LoongServe: Efficiently Serving Long-Context Large Language Models with Elastic Sequence Parallelism',
                href: 'https://doi.org/10.1145/3694715.3695948',
                venue: 'SOSP 2024',
              },
              {
                title: 'RingAttention with Blockwise Transformers for Near-Infinite Context',
                href: 'https://openreview.net/forum?id=WsRHpHH4s0',
                venue: 'ICLR 2024',
              },
            ],
          },
          {
            topic: 'Hardware-aware algorithm design',
            papers: [
              {
                title: 'FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness',
                href: 'https://proceedings.neurips.cc/paper_files/paper/2022/hash/67d57c32e20fd0a7a302cb81d36e40d5-Abstract-Conference.html',
                venue: 'NeurIPS 2022',
              },
              {
                title: 'Fast Inference from Transformers via Speculative Decoding',
                href: 'https://proceedings.mlr.press/v202/leviathan23a.html',
                venue: 'ICML 2023',
              },
            ],
          },
          {
            topic: 'Caching for LLM inference',
            papers: [
              {
                title: 'Mooncake: Trading More Storage for Less Computation — A KVCache-centric Architecture for Serving LLM Chatbot',
                href: 'https://www.usenix.org/conference/fast25/presentation/qin',
                venue: 'FAST 2025',
              },
              {
                title: 'Strata: Hierarchical Context Caching for Long Context Language Model Serving',
                href: 'https://www.usenix.org/conference/osdi26/presentation/xie-zhiqiang',
                venue: 'OSDI 2026',
              },
            ],
          },
          {
            topic: 'Advanced scheduling for LLM serving',
            papers: [
              {
                title: 'Parrot: Efficient Serving of LLM-based Applications with Semantic Variable',
                href: 'https://www.usenix.org/conference/osdi24/presentation/lin-chaofan',
                venue: 'OSDI 2024',
              },
              {
                title: 'MuxServe: Flexible Spatial-Temporal Multiplexing for Multiple LLM Serving',
                href: 'https://proceedings.mlr.press/v235/duan24a.html',
                venue: 'ICML 2024',
              },
            ],
          },
          {
            topic: 'Power efficiency for LLM inference',
            papers: [
              {
                title: 'Characterizing Power Management Opportunities for LLMs in the Cloud',
                href: 'https://doi.org/10.1145/3620666.3651329',
                venue: 'ASPLOS 2024',
              },
              {
                title: 'DynamoLLM: Designing LLM Inference Clusters for Performance and Energy Efficiency',
                href: 'https://doi.org/10.1109/HPCA61900.2025.00102',
                venue: 'HPCA 2025',
              },
            ],
          },
        ],
      },
      {
        name: 'Model architectures',
        sessions: [
          {
            topic: 'State space models',
            papers: [
              {
                title: 'Resurrecting Recurrent Neural Networks for Long Sequences',
                href: 'https://proceedings.mlr.press/v202/orvieto23a.html',
                venue: 'ICML 2023',
              },
              {
                title: 'Retentive Network: A Successor to Transformer for Large Language Models',
                href: 'https://arxiv.org/abs/2307.08621',
                venue: 'arXiv 2023',
              },
            ],
          },
          {
            topic: 'DeepSeek-V3: architecture and system co-design',
            papers: [
              {
                title: 'DeepSeek-V3 Technical Report',
                href: 'https://arxiv.org/abs/2412.19437',
                venue: 'arXiv 2024',
              },
            ],
          },
        ],
      },
      {
        name: 'Compression, NAS and federated learning',
        sessions: [
          {
            topic: 'Model compression and quantization',
            papers: [
              {
                title: 'Inshrinkerator: Compressing Deep Learning Training Checkpoints via Dynamic Quantization',
                href: 'https://doi.org/10.1145/3698038.3698553',
                venue: 'SoCC 2024',
              },
              {
                title: 'RocketKV: Accelerating Long-Context LLM Inference via Two-Stage KV Cache Compression',
                href: 'https://proceedings.mlr.press/v267/behnam25a.html',
                venue: 'ICML 2025',
              },
              {
                title: 'SqueezeNet: AlexNet-level accuracy with 50x fewer parameters and <0.5MB model size',
                href: 'https://arxiv.org/abs/1602.07360',
                venue: 'arXiv 2016',
              },
              {
                title: 'Rethinking the Value of Network Pruning',
                href: 'https://openreview.net/forum?id=rJlnB3C5Ym',
                venue: 'ICLR 2019',
              },
            ],
          },
          {
            topic: 'Mixed-precision DNNs',
            papers: [
              {
                title: 'Post-Training Piecewise Linear Quantization for Deep Neural Networks',
                href: 'https://www.ecva.net/papers/eccv_2020/papers_ECCV/html/2949_ECCV_2020_paper.php',
                venue: 'ECCV 2020',
              },
              {
                title: 'Rethinking Floating Point Overheads for Mixed Precision DNN Accelerators',
                href: 'https://proceedings.mlsys.org/paper_files/paper/2021/hash/e96c462898b47600c6f0b1c40979e8ca-Abstract.html',
                venue: 'MLSys 2021',
              },
            ],
          },
          {
            topic: 'Neural architecture search',
            papers: [
              {
                title: 'A Comprehensive Survey on Hardware-Aware Neural Architecture Search',
                href: 'https://arxiv.org/abs/2101.09336',
                venue: 'arXiv 2021',
              },
              {
                title: 'DARTS: Differentiable Architecture Search',
                href: 'https://openreview.net/forum?id=S1eYHoC5FX',
                venue: 'ICLR 2019',
              },
            ],
          },
          {
            topic: 'Deployment-aware neural architecture search',
            papers: [
              {
                title: 'DεpS: Delayed ε-Shrinking for Faster Once-For-All Training',
                href: 'https://www.ecva.net/papers/eccv_2024/papers_ECCV/html/12638_ECCV_2024_paper.php',
                venue: 'ECCV 2024',
              },
              {
                title: 'BigNAS: Scaling Up Neural Architecture Search with Big Single-Stage Models',
                href: 'https://www.ecva.net/papers/eccv_2020/papers_ECCV/html/363_ECCV_2020_paper.php',
                venue: 'ECCV 2020',
              },
            ],
          },
          {
            topic: 'Federated learning and architecture search',
            papers: [
              {
                title: 'Flame: Simplifying Topology Extension in Federated Learning',
                href: 'https://doi.org/10.1145/3620678.3624665',
                venue: 'SoCC 2023',
              },
              {
                title: 'SuperFedNAS: Cost-Efficient Federated Neural Architecture Search for On-Device Inference',
                href: 'https://www.ecva.net/papers/eccv_2024/papers_ECCV/html/10165_ECCV_2024_paper.php',
                venue: 'ECCV 2024',
              },
            ],
          },
        ],
      },
      {
        name: 'Applications',
        sessions: [
          {
            topic: 'AI for healthcare',
            papers: [
              {
                title: 'HOLMES: Health OnLine Model Ensemble Serving for Deep Learning Models in Intensive Care Units',
                href: 'https://doi.org/10.1145/3394486.3403212',
                venue: 'KDD 2020',
              },
              {
                title: 'UnfoldML: Cost-Aware and Uncertainty-Based Dynamic 2D Prediction for Multi-Stage Classification',
                href: 'https://proceedings.neurips.cc/paper_files/paper/2022/hash/1d8f05e4da49a4e1e1b052a3046bceac-Abstract-Conference.html',
                venue: 'NeurIPS 2022',
              },
            ],
          },
          {
            topic: 'Cyber-physical systems',
            papers: [
              {
                title: 'Pylot: A Modular Platform for Exploring Latency-Accuracy Tradeoffs in Autonomous Vehicles',
                href: 'https://doi.org/10.1109/ICRA48506.2021.9561747',
                venue: 'ICRA 2021',
              },
              {
                title: 'D3: A Dynamic Deadline-Driven Approach for Building Autonomous Vehicles',
                href: 'https://doi.org/10.1145/3492321.3519576',
                venue: 'EuroSys 2022',
              },
            ],
          },
        ],
      },
      {
        name: 'Security',
        sessions: [
          {
            topic: 'AI systems security (guest lecture)',
            papers: [
              {
                title: 'VillainNet: Targeted Poisoning Attacks Against SuperNets Along the Accuracy-Latency Pareto Frontier',
                href: 'https://doi.org/10.1145/3719027.3765185',
                venue: 'CCS 2025',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'llm',
    code: 'CS 7652',
    name: 'Large Language Models',
    term: 'Fall 2026',
    instructor: {
      name: 'Alan Ritter',
      href: 'https://aritter.github.io/',
    },
    themes: [
      {
        name: 'Training and reinforcement learning',
        sessions: [
          {
            topic: 'Reasoning',
            papers: [
              {
                title: 'Probabilistic Reasoning with LLMs for k-anonymity Estimation',
                href: 'https://arxiv.org/abs/2503.09674',
                venue: 'NeurIPS 2025',
              },
            ],
          },
          {
            topic: 'Training foundations',
            papers: [
              {
                title: 'Pre-training under infinite compute',
                href: 'https://arxiv.org/abs/2509.14786',
                venue: 'ICLR 2026',
              },
              {
                title: 'On the Interplay of Pre-Training, Mid-Training, and RL on Reasoning Language Models',
                href: 'https://arxiv.org/abs/2512.07783',
                venue: 'ICML 2026',
              },
            ],
          },
          {
            topic: 'Agentic reinforcement learning',
            papers: [
              {
                title: 'Single-Rollout Asynchronous Optimization for Agentic Reinforcement Learning',
                href: 'https://arxiv.org/abs/2607.07508',
                venue: 'arXiv 2026',
              },
              {
                title: 'Reuse your FLOPs: Scaling RL on Hard Problems by Conditioning on Very Off-Policy Prefixes',
                href: 'https://arxiv.org/abs/2601.18795',
                venue: 'ICML 2026',
              },
            ],
          },
          {
            topic: 'Pre-training and reasoning data',
            papers: [
              {
                title: 'RLP: Reinforcement as a Pretraining Objective',
                href: 'https://arxiv.org/abs/2510.01265',
                venue: 'ICLR 2026',
              },
              {
                title: 'Learning from Synthetic Data Improves Multi-hop Reasoning',
                href: 'https://arxiv.org/abs/2603.02091',
                venue: 'ICLR 2026',
              },
            ],
          },
        ],
      },
      {
        name: 'Agents',
        sessions: [
          {
            topic: 'Guest lecture',
            papers: [],
            note: 'Young Jin Kim (Microsoft AI), Training Agentic Models: From Reasoning LLMs to Production SWE Agents',
          },
          {
            topic: 'Agents',
            papers: [
              {
                title: 'Learning to Discover at Test Time',
                href: 'https://arxiv.org/abs/2601.16175',
                venue: 'ICML 2026',
              },
              {
                title: 'Towards Execution-Grounded Automated AI Research',
                href: 'https://arxiv.org/abs/2601.14525',
                venue: 'ICML 2026',
                role: 'Discussion lead',
              },
              {
                title: 'Agent World Model: Infinity Synthetic Environments for Agentic Reinforcement Learning',
                href: 'https://arxiv.org/abs/2602.10090',
                venue: 'ICML 2026',
              },
              {
                title: 'Recursive Language Models',
                href: 'https://arxiv.org/abs/2512.24601',
                venue: 'NeurIPS 2026',
              },
              {
                title: 'ECHO: Terminal Agents Learn World Models for Free',
                href: 'https://arxiv.org/abs/2605.24517',
                venue: 'NeurIPS 2026',
              },
            ],
          },
        ],
      },
      {
        name: 'User interactions',
        sessions: [
          {
            topic: 'User interactions',
            papers: [
              {
                title: 'IEvoAgent: Evolving Conversational Agent based on User Implicit Feedback',
                href: 'https://aclanthology.org/2026.acl-long.441/',
                venue: 'ACL 2026',
              },
              {
                title: 'LLMs Get Lost In Multi-Turn Conversation',
                href: 'https://arxiv.org/abs/2505.06120',
                venue: 'ICLR 2026',
              },
              {
                title: 'Optimizing User Profiles via Contextual Bandits for Retrieval-Augmented LLM Personalization',
                href: 'https://arxiv.org/abs/2601.12078',
                venue: 'ACL 2026',
              },
              {
                title: 'SWE-chat: Coding Agent Interactions From Real Users in the Wild',
                href: 'https://arxiv.org/abs/2604.20779',
                venue: 'COLM 2026',
              },
            ],
          },
        ],
      },
      {
        name: 'Architectures and decoding',
        sessions: [
          {
            topic: 'Model architectures and agent behavior',
            papers: [
              {
                title: 'Unlocking the Potential of Diffusion Language Models through Template Infilling',
                href: 'https://arxiv.org/abs/2510.13870',
                venue: 'ACL 2026',
              },
              {
                title: 'Shoot First, Ask Questions Later? Building Rational Agents that Explore and Act Like People',
                href: 'https://arxiv.org/abs/2510.20886',
                venue: 'ICLR 2026',
              },
            ],
          },
          {
            topic: 'Foundation models',
            papers: [
              {
                title: 'Kimi Linear: An Expressive, Efficient Attention Architecture',
                href: 'https://arxiv.org/abs/2510.26692',
                venue: 'arXiv 2025',
              },
            ],
          },
          {
            topic: 'Decoding and uncertainty',
            papers: [
              {
                title: 'p-less Sampling: A Robust Hyperparameter-Free Approach for LLM Decoding',
                href: 'https://arxiv.org/abs/2509.23234',
                venue: 'ICLR 2026',
                role: 'Presented',
              },
              {
                title: 'Calibration-Aware Policy Optimization for Reasoning LLMs',
                href: 'https://arxiv.org/abs/2604.12632',
                venue: 'ACL 2026',
              },
            ],
          },
        ],
      },
      {
        name: 'Knowledge, interpretability and memory',
        sessions: [
          {
            topic: 'Knowledge and interpretability',
            papers: [
              {
                title: 'Do LLMs Signal When They\'re Right? Evidence from Neuron Agreement',
                href: 'https://arxiv.org/abs/2510.26277',
                venue: 'ICML 2026',
              },
              {
                title: 'Language Models Struggle to Use Representations Learned In-Context',
                href: 'https://arxiv.org/abs/2602.04212',
                venue: 'ACL 2026',
              },
              {
                title: 'How much do language models memorize?',
                href: 'https://arxiv.org/abs/2505.24832',
                venue: 'ICML 2026',
              },
            ],
          },
          {
            topic: 'Memory and reasoning compression',
            papers: [
              {
                title: 'MemoryBench: A Benchmark for Memory and Continual Learning in LLM Systems',
                href: 'https://arxiv.org/abs/2510.17281',
                venue: 'ICML 2026',
              },
              {
                title: 'TL;DR: Too Long, Do Re-weighting for Efficient LLM Reasoning Compression',
                href: 'https://arxiv.org/abs/2506.02678',
                venue: 'ACL 2026',
              },
            ],
          },
        ],
      },
      {
        name: 'Safety',
        sessions: [
          {
            topic: 'Safety',
            papers: [
              {
                title: 'CRISP: Persistent Concept Unlearning via Sparse Autoencoders',
                href: 'https://arxiv.org/abs/2508.13650',
                venue: 'ACL 2026',
              },
              {
                title: 'Estimating Tail Risks in Language Model Output Distributions',
                href: 'https://arxiv.org/abs/2604.22167',
                venue: 'ICML 2026',
              },
              {
                title: 'GPT-Red: Automated Red Teaming via Self-Play at Scale',
                href: 'https://arxiv.org/abs/2607.26115',
                venue: 'arXiv 2026',
              },
              {
                title: 'Large Language Models Develop Novel Social Biases Through Adaptive Exploration',
                href: 'https://arxiv.org/abs/2511.06148',
                venue: 'ICML 2026',
              },
              {
                title: 'Investigating and Alleviating Harm Amplification in LLM Interactions',
                href: 'https://arxiv.org/abs/2606.02423',
                venue: 'EMNLP 2026',
              },
            ],
          },
        ],
      },
    ],
  },
]
