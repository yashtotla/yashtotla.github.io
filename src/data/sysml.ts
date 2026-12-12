export interface Resource {
  title: string
  href: string
  source: string
  kind: string
  note: string
}

export interface ResourceGroup {
  topic: string
  items: Array<Resource>
}

export const resourceGroups: Array<ResourceGroup> = [
  {
    topic: 'Start here',
    items: [
      {
        title: 'ML Systems',
        href: 'https://mlsysbook.ai/',
        source: 'mlsysbook.ai',
        kind: 'book',
        note: 'CMU uses this as a resource for their graduate-level ML Systems course.',
      },
      {
        title: 'Awesome-ML-SYS-Tutorial',
        href: 'https://github.com/zhaochenyang20/Awesome-ML-SYS-Tutorial',
        source: 'zhaochenyang20',
        kind: 'collection',
        note: 'A living collection of ML-systems and serving deep-dives.',
      },
      {
        title: 'mlsys-reading-list',
        href: 'https://github.com/Anirudhaagrawal/mlsys-reading-list',
        source: 'Anirudhaagrawal',
        kind: 'collection',
        note: 'A curated reading list for ramping up on ML systems.',
      },
      {
        title: 'Transformer Explainer',
        href: 'https://poloclub.github.io/transformer-explainer/',
        source: 'poloclub.github.io',
        kind: 'interactive',
        note: 'A cool visualizer for seeing how a transformer works.',
      },
    ],
  },
  {
    topic: 'GPUs and kernels',
    items: [
      {
        title: 'CUDA C++ Programming Guide',
        href: 'https://docs.nvidia.com/cuda/cuda-c-programming-guide/index.html',
        source: 'NVIDIA',
        kind: 'docs',
        note: 'The reference for the CUDA programming model and memory hierarchy.',
      },
      {
        title: 'How to Optimize a CUDA Matmul Kernel',
        href: 'https://siboehm.com/articles/22/CUDA-MMM',
        source: 'siboehm.com',
        kind: 'article',
        note: 'A worklog that takes a naive matmul kernel step by step toward cuBLAS speed.',
      },
      {
        title: 'The Physics of LLM Inference',
        href: 'https://elliotarledge.gumroad.com/l/physics-llm-inference',
        source: 'Elliot Arledge',
        kind: 'book',
        note: 'The math and mechanics behind LLM inference performance.',
      },
      {
        title: 'GPU MODE',
        href: 'https://www.gpumode.com/home',
        source: 'gpumode.com',
        kind: 'community',
        note: 'Community for GPU programming and ML-systems performance.',
      },
    ],
  },
  {
    topic: 'Training at scale',
    items: [
      {
        title: 'Megatron-LM',
        href: 'https://github.com/NVIDIA/Megatron-LM',
        source: 'NVIDIA',
        kind: 'repo',
        note: 'Tensor, pipeline and sequence parallel training for large transformers.',
      },
      {
        title: 'vTrain',
        href: 'https://github.com/VIA-Research/vTrain',
        source: 'VIA-Research',
        kind: 'repo',
        note: 'Profiling-based simulator that predicts LLM training step time for a parallelism plan (MICRO 2024).',
      },
      {
        title: 'MegaScale',
        href: 'https://www.usenix.org/conference/nsdi24/presentation/jiang-ziheng',
        source: 'NSDI 2024',
        kind: 'paper',
        note: 'What it takes to train an LLM on more than 10,000 GPUs, with real step times.',
      },
      {
        title: 'InternEvo training performance',
        href: 'https://github.com/InternLM/InternEvo/blob/develop/doc/en/train_performance.md',
        source: 'InternLM',
        kind: 'docs',
        note: 'Published 7B training throughput across GPU counts and parallelism settings.',
      },
      {
        title: 'MLPerf Training results',
        href: 'https://github.com/mlcommons/training_results_v6.0',
        source: 'MLCommons',
        kind: 'dataset',
        note: 'Audited training times and full logs across GPU systems.',
      },
    ],
  },
  {
    topic: 'Inference and serving',
    items: [
      {
        title: 'nano-vLLM: a tiny inference engine',
        href: 'https://boringbot.substack.com/p/nano-vllm-a-tiny-inference-engine',
        source: 'boringbot.substack.com',
        kind: 'article',
        note: 'Builds a minimal inference engine end to end — a readable path into serving internals.',
      },
      {
        title: 'Inference Engineering',
        href: 'https://www.baseten.co/inference-engineering/',
        source: 'Philip Kiely · Baseten',
        kind: 'guide',
        note: 'Practical guide to serving LLMs efficiently in production.',
      },
    ],
  },
  {
    topic: 'Cluster scheduling',
    items: [
      {
        title: 'Blox',
        href: 'https://github.com/msr-fiddle/blox',
        source: 'msr-fiddle',
        kind: 'repo',
        note: 'Modular toolkit for building and comparing deep learning schedulers (EuroSys 2024).',
      },
      {
        title: 'Gavel',
        href: 'https://github.com/stanford-futuredata/gavel',
        source: 'stanford-futuredata',
        kind: 'repo',
        note: 'Heterogeneity-aware policies, a simulator and throughput profiles (OSDI 2020).',
      },
      {
        title: 'Sia',
        href: 'https://github.com/siasosp23/artifacts',
        source: 'siasosp23',
        kind: 'repo',
        note: 'Heterogeneity-aware elastic scheduling, with a simulator and Philly and Helios workloads (SOSP 2023).',
      },
      {
        title: 'Pollux',
        href: 'https://github.com/petuum/adaptdl/tree/osdi21-artifact',
        source: 'petuum',
        kind: 'repo',
        note: 'Goodput-optimized elastic scheduling; the artifact branch has the simulator (OSDI 2021).',
      },
      {
        title: 'Tiresias',
        href: 'https://github.com/SymbioticLab/Tiresias',
        source: 'SymbioticLab',
        kind: 'repo',
        note: 'GPU cluster manager and simulator for the 2D-LAS policy (NSDI 2019).',
      },
      {
        title: 'Arena',
        href: 'https://github.com/sjtu-epcc/arena',
        source: 'sjtu-epcc',
        kind: 'repo',
        note: 'Co-designs adaptive parallelism and scheduling, with a large profile database (EuroSys 2026).',
      },
      {
        title: 'Synergy',
        href: 'https://github.com/msr-fiddle/synergy',
        source: 'msr-fiddle',
        kind: 'repo',
        note: 'Schedules CPU and memory alongside GPUs on multi-tenant clusters (OSDI 2022).',
      },
      {
        title: 'Shockwave',
        href: 'https://github.com/uw-mad-dash/shockwave',
        source: 'uw-mad-dash',
        kind: 'repo',
        note: 'Fair scheduling for jobs that adapt during training, built on Gavel (NSDI 2023).',
      },
      {
        title: 'ElasticFlow',
        href: 'https://github.com/pkusys/ElasticFlow',
        source: 'pkusys',
        kind: 'repo',
        note: 'Deadline-aware elastic scheduling for serverless training (ASPLOS 2023).',
      },
    ],
  },
  {
    topic: 'Traces and datasets',
    items: [
      {
        title: 'Acme traces',
        href: 'https://github.com/InternLM/AcmeTrace',
        source: 'InternLM',
        kind: 'dataset',
        note: 'LLM development jobs from two Shanghai AI Lab clusters (NSDI 2024).',
      },
      {
        title: 'Philly traces',
        href: 'https://github.com/msr-fiddle/philly-traces',
        source: 'msr-fiddle',
        kind: 'dataset',
        note: 'Microsoft’s 2017 multi-tenant GPU cluster trace, the classic scheduling workload.',
      },
      {
        title: 'Helios traces',
        href: 'https://github.com/S-Lab-System-Group/HeliosData',
        source: 'S-Lab-System-Group',
        kind: 'dataset',
        note: 'Deep learning jobs from SenseTime’s Helios GPU clusters.',
      },
      {
        title: 'Alibaba PAI GPU trace',
        href: 'https://github.com/alibaba/clusterdata/tree/master/cluster-trace-gpu-v2020',
        source: 'alibaba',
        kind: 'dataset',
        note: 'Two months of jobs from Alibaba’s PAI GPU cluster in 2020.',
      },
      {
        title: 'ITP traces',
        href: 'https://github.com/microsoft/elasticflow-traces',
        source: 'microsoft',
        kind: 'dataset',
        note: 'Jobs from Microsoft’s Integrated Training Platform, released with ElasticFlow.',
      },
    ],
  },
  {
    topic: 'LLM tooling',
    items: [
      {
        title: 'Transformers',
        href: 'https://github.com/huggingface/transformers',
        source: 'huggingface',
        kind: 'repo',
        note: 'Load, run and fine-tune open models.',
      },
      {
        title: 'PEFT',
        href: 'https://github.com/huggingface/peft',
        source: 'huggingface',
        kind: 'repo',
        note: 'LoRA and other parameter-efficient fine-tuning methods.',
      },
      {
        title: 'sentence-transformers',
        href: 'https://github.com/UKPLab/sentence-transformers',
        source: 'UKPLab',
        kind: 'repo',
        note: 'Embedding models for semantic search and retrieval.',
      },
      {
        title: 'FAISS',
        href: 'https://github.com/facebookresearch/faiss',
        source: 'facebookresearch',
        kind: 'repo',
        note: 'Fast similarity search over dense vectors.',
      },
      {
        title: 'OpenRouter',
        href: 'https://openrouter.ai',
        source: 'openrouter.ai',
        kind: 'service',
        note: 'One API across many model providers.',
      },
    ],
  },
  {
    topic: 'Keeping up',
    items: [
      {
        title: 'Aleksa Gordić',
        href: 'https://www.aleksagordic.com/blog',
        source: 'aleksagordic.com',
        kind: 'blog',
        note: 'Deep, honest write-ups on ML systems and model internals.',
      },
      {
        title: 'Lee Robinson',
        href: 'https://leerob.com/',
        source: 'leerob.com',
        kind: 'blog',
        note: 'Coding agents, building software with AI, and making hard tech easy to understand.',
      },
      {
        title: 'Umar Jamil',
        href: 'https://www.youtube.com/@umarjamilai',
        source: 'youtube.com',
        kind: 'channel',
        note: 'Long-form deep dives.',
      },
      {
        title: 'Jia-Bin Huang',
        href: 'https://www.youtube.com/@jbhuang0604',
        source: 'youtube.com',
        kind: 'channel',
        note: 'Explains research papers.',
      },
      {
        title: 'Sam Witteveen',
        href: 'https://www.youtube.com/@samwitteveenai',
        source: 'youtube.com',
        kind: 'channel',
        note: 'Hands-on with whatever new stuff comes out.',
      },
      {
        title: 'AI neolabs & more',
        href: 'https://x.com/i/lists/2061778489036923248',
        source: '@aimalysheva',
        kind: 'X list',
        note: 'Curated list of AI neolabs and the people building them.',
      },
      {
        title: 'FollowML',
        href: 'https://x.com/i/lists/1315972265666904068',
        source: '@followML_',
        kind: 'X list',
        note: 'Curated list for keeping up with ML on X.',
      },
    ],
  },
]
